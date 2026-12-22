import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(path.join(root, 'package.json'));
const source = await fs.readFile(path.join(root, 'app/assistant/page.js'), 'utf8');
const { DEFAULT_ASSISTANT_CONFIG } = await import(pathToFileURL(path.join(root, 'lib/assistantConstants.js')));
const rate = Number(source.match(/const AMD_SPECIAL_COPAY_RATE = ([\d.]+);/)[1]);
const body = source.match(/const genPriceInfo = \(drug, mode\) => \{([\s\S]*?)\n    \};/)[1];
const actualPriceFunction = new Function('drug', 'mode', 'diag', 'config', 'AMD_SPECIAL_COPAY_RATE', body);
const quote = (drug, mode, diag = 'AMD', config = DEFAULT_ASSISTANT_CONFIG) => actualPriceFunction(drug, mode, diag, config, rate);

test('nAMD reimbursed drug and injection fee both use 7%, even at a different institution rate', () => {
  const drug = { price: 1000000, hasProgram: true, is50: true, payR: 100000, payN: 240000 };
  assert.deepEqual(quote(drug, 'R', 'AMD', { injFee: 100000, hospRate: 0.6 }), { total: 77000, final: 77000, hasSupport: false });
  assert.equal(quote(drug, 'R', 'AMD', { injFee: 100000, hospRate: 0.3 }).total, 77000);
});

test('default Vabysmo and HD Eylea costs use 7% and whole-won rounding', () => {
  assert.equal(quote(DEFAULT_ASSISTANT_CONFIG.drugs.find(drug => drug.name === 'Vabysmo'), 'R').total, 57407);
  assert.equal(quote(DEFAULT_ASSISTANT_CONFIG.drugs.find(drug => drug.name === 'HD Eylea'), 'R').total, 64347);
});

test('non-reimbursed AMD and other diagnoses retain the institution and support calculations', () => {
  const drug = { price: 1000000, hasProgram: true, is50: true, payR: 100000, payN: 240000 };
  const config = { injFee: 100000, hospRate: 0.6 };
  assert.deepEqual(quote(drug, 'O', 'AMD', config), { total: 1060000, final: 820000, hasSupport: true });
  assert.deepEqual(quote(drug, 'R', 'DME', config), { total: 660000, final: 360000, hasSupport: true });
  assert.deepEqual(quote({ ...drug, hasProgram: false }, 'R', 'DME', config), { total: 660000, final: 660000, hasSupport: false });
  assert.deepEqual(quote({ ...drug, is50: false }, 'R', 'DME', config), { total: 660000, final: 560000, hasSupport: true });
});

test('actual cost component renders the new amount, 7% explanation, and four-week nAMD guidance', () => {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const { transformSync } = require('next/dist/build/swc');
  const begin = source.indexOf('const INSURANCE_GUIDE =');
  const end = source.indexOf('// --- Dry AMD 위험도');
  assert.ok(begin > 0 && end > begin);
  const fragment = `const { useState } = require('react');\n${source.slice(begin, end)}\nmodule.exports = CostSection;`;
  const { code } = transformSync(fragment, { filename: 'cost-section-test.jsx', jsc: { parser: { syntax: 'ecmascript', jsx: true }, transform: { react: { runtime: 'automatic' } }, target: 'es2020' }, module: { type: 'commonjs' } });
  const compiledModule = { exports: {} };
  vm.runInNewContext(code, { module: compiledModule, exports: compiledModule.exports, require });
  const html = renderToStaticMarkup(React.createElement(compiledModule.exports, { config: DEFAULT_ASSISTANT_CONFIG }));
  assert.ok(html.includes('57,407원') && html.includes('64,347원'));
  assert.ok(html.includes('본인부담률 7%'));
  assert.ok(html.includes('Aflibercept 8mg(HD Eylea), Faricimab(Vabysmo): 4주'));
  assert.ok(html.includes('최소 간격(허가사항)'));
  assert.ok(!html.includes('Vabysmo는 초기 치료 이후에도'));
  assert.ok(!html.includes('Faricimab(8주)'));
  assert.ok(source.includes('HbA1c ≤ 10%'));
  assert.ok(source.includes('5차 투여부터 교정시력 0.1 이하'));
});
