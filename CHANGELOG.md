- [2026-12-22] 사용자 요청에 따라 nAMD 급여 가이드의 Vabysmo·HD Eylea 추가 투여간격 설명 문단 삭제. 최소 4주 간격 안내와 산정특례 7% 계산은 유지. 기존 비용·화면 회귀 테스트 4개 통과. 수정: app/assistant/page.js, tests/injectionCosts.test.mjs
- [2026-12-21] 진료도우미 주사 비용 계산기의 nAMD 산정특례 급여 약제비·시술료 본인부담률을 10%→7%로 변경(2026-12-01 진료분 기준). nAMD 최소 투여 간격 안내에 Vabysmo·HD Eylea 4주 허가사항과 적용 조건을 명시하고 급여요건과 구분. 기타 질환·비급여·지원금 로직 유지. 회귀 테스트 4개·린트·배포 빌드 통과. 수정: app/assistant/page.js, 신규: tests/injectionCosts.test.mjs
- [2026-12-18] 메인 메뉴 아래 공유 문서 영역 추가: 재단 지원금 신청 및 기타 공유문서·페이지 3개 링크를 새 탭으로 연결. 수정: app/page.js.
- [2026-10-23] 일과 통계를 평일 반나절별 대표 업무 1회로 통일(수술실 우선, 다음 교수외래), 실 근무일은 배치된 반나절×0.5로 계산하고 휴가·오프 메모 차감 제외. 분류 밖 업무는 기타 업무 열로 보존하고 주말 주간 배치는 일과 통계에서 제외·안내, 주말 당직은 유지. 245일 전수 및 최종/최근 3개월 모두 업무 합계=실 근무일×2 대조 완료. 테스트 15개·화면 수치 대조·배포 빌드 통과. 수정: lib/rosterStatistics.js, app/edit/statistics/page.js, tests/rosterStatistics.test.mjs
- [2026-10-23] 차지표를 드래그 전용 단일 행 구조로 간소화하고 행 추가·마지막 행 삭제를 표 하단에 통합. 전공의·PA 일과 통계에 실 근무일/공통 근무일 및 휴가·오프 일수 추가(반차 0.5일, 모든 주간 업무 기준). 당직표에 주말을 제외한 평일 공휴일 추정 횟수 추가(주간 배치 없는 평일, 요일 합계에 중복 가산하지 않음). 집계 테스트 13개·격리 브라우저·배포 빌드 통과. 수정: components/ChargeAssignments.js, lib/rosterStatistics.js, app/edit/statistics/page.js, tests/rosterStatistics.test.mjs
- [2026-10-23] 배치표 작성 화면에 교수별 전공의·PA 차지표 추가(행 편집·드래그·날짜별 저장·최근 차지 승계), 기간별 배치 통계 페이지 추가(최근 3개월 기본값·기간 필터·임시저장 선택·전공의 업무/요일별 당직·PA 업무 집계·무배치 인원 제외·휴진 제외). 로컬 집계 테스트와 격리된 브라우저 테스트 검증. 수정: app/edit/page.js, 신규: components/ChargeAssignments.js, lib/chargeAssignments.js, lib/rosterStatistics.js, app/edit/statistics/page.js, tests/rosterStatistics.test.mjs
- [2026-03-22] 인공수정체 팝업 인쇄 안내문(PDF) 레이아웃 및 디자인 개편: 1x3 Grid 배치, 폰트 상향, 불필요 영역(라벨 등) 삭제 등 제한된 용지 공간 효율과 가독성 최적화 (수정: app/assistant/page.js)
- [2026-03-22] 인공수정체 안내문 세부 UI 수정: 환자 등록번호 필드 삭제 및 안구 선택 체크박스형 UI(우안/좌안/양안) 도입, 화면 내 렌즈 설명 서브텍스트 숨김, 비추천 시 비활성화(흐려짐) 효과 제거, 추천/선택/비추천 버튼 상태 색상을 각각 초록/주황/빨강의 직관적 테마로 변경 (수정: app/assistant/page.js)
- [2026-03-21] 진료도우미 '인공수정체 안내문' 기능 대대적 개편: 순차적 선택 방식으로 변경 (난시 교정 토글 → Group A 4개 / Group B 6개 렌즈 옵션 → 추천/선택가능/비추천 설정), 출력 시 window.open() 방식 PDF 팝업 생성 (참고자료 PDF 원문 기반 장단점/추천대상 포함), @media print CSS 폐기 (수정: app/assistant/page.js, app/assistant/assistant.css)
- [2026-03-19] 진료도우미 '인공수정체 안내문' 기능 구현: 입력 폼을 통한 환자정보/추천렌즈/난시교정 설정, 직관적인 아이콘과 특징을 포함한 추천 렌즈 동적 렌더링, A4 용지 최적화 인쇄(Print CSS) 레이아웃 적용 (수정: app/assistant/page.js, app/assistant/assistant.css)
- [2026-03-16] .gitignore에 진료도우미 및 참고자료 폴더 추가 (수정: .gitignore)
- [2026-03-15] 진료도우미 Dry AMD 위험도 계산기 AREDS Report 42 반영: RPD(Reticular Pseudodrusen) 유무에 따른 위험도 산정 로직 적용, 위험도 그래프 UI 개선(10개 막대 및 No/With RPD 분리), Figure 4/5 병합 노출 (수정: app/assistant/page.js, 명칭변경: public/report18_fig5.png)
- [2026-03-13] 메인페이지 OPHWS 타이틀 하단에 현재 날짜(`todayStr`) 표기 기능 원상 복구 (수정: app/page.js)
- [2026-03-13] 진료도우미 기능 확장: 좌측 사이드바에 '인공수정체 안내문' 신규 탭 추가(렌즈 모양 아이콘 적용) 및 '추후 구현 예정' 안내 모달 연동 (수정: app/assistant/page.js)
- [2026-03-13] 메인페이지 상단 로고 아이콘(`ophws_icon.png`) 제거를 통한 UI 간소화 반영 (수정: app/page.js)
- [2026-03-13] 진료도우미(Assistant) 주사일정계산기 UX 개선: 설명 문구 변경(텍스트로 보낼 수 있습니다 -> 복사할 수 있습니다), Mode 1 및 Mode 2 타이틀 글자 크기 상향(`text-[10px]` -> `text-sm`), 날짜 복사 시 확인 버튼이 필요한 `alert()` 대신 하단 휘발성 Toast 메시지로 변경 (수정: app/assistant/page.js)
- [2026-03-13] `[object Event]` 런타임 에러 추가 대응: 메인 페이지(`app/page.js`) 내 비동기 데이터 로딩 함수(`fetchData`, `fetchRole`)에 `try-catch` 예외 처리를 추가하여, 로그아웃 후 재진입 시 발생할 수 있는 Unhandled Promise Rejection 방지
- [2026-03-13] 메인/뷰어/어시스턴트 페이지 UI 타이포그래피 및 여백 교정: 메인 페이지 타이틀 여백 축소 및 대문자(SCHEDULE VIEWER) 통일, 진료도우미 로고 이탤릭체 제거, 뷰어 타이틀 스타일 동기화 (수정: app/page.js, app/view/page.js, app/assistant/assistant.css)
- [2026-03-13] 시스템 설정 전역 배포(Deploy) 기능 추가: 관리자(admin) 권한 확인 후 설정 모달 하단에 '전역 설정 배포' 버튼 노출. 클릭 시 assistant_global_config에 새로운 버전으로 설정 배포 및 버전 동기화 처리, 무한 재귀 RLS 해결 (신규: supabase_add_global_deploy_policy.sql, 수정: app/assistant/page.js, app/assistant/assistant.css, lib/assistantConfig.js)
- [2026-03-13] 시스템 설정 모달 이식: Supabase DB 기반 2-Layer config (전역+개인 오버라이드), 설정 모달 UI(날짜 형식 / 기관분류·시술료·약제 테이블·급여 매트릭스), 저장/내보내기/불러오기, 전역 업데이트 알림 구현 (신규: lib/assistantConfig.js, 수정: app/assistant/page.js, app/assistant/assistant.css, lib/assistantConstants.js)
- [2026-03-11] Dry AMD 위험도 계산기 원본 포팅: AREDS Simplified Severity Scale 양안 체크박스, 스코어링 로직, 결과 패널, Fig5 이미지, Fig6 바 차트, RESET 기능 구현 (수정파일: app/assistant/page.js, public/fig5.png)
- [2026-03-11] 주사 비용 계산기 원본 포팅: 약제 데이터 교체(Avastin 추가, 실제 가격/지원금), Avastin 허가외 표시, 지원 프로그램 payback 반영, 질환별 보험 급여 가이드 추가, 설명 텍스트 수정 (수정파일: app/assistant/page.js, app/assistant/assistant.css)
- [2026-03-11] 주사 일정 계산기 Mode 1/2 애니메이션 격리: ResultCard/OffsetBadge를 ScheduleSection 바깥으로 분리하여, 한쪽 모드 입력 시 다른 모드의 결과 카드가 재애니메이션되지 않도록 수정 (수정파일: app/assistant/page.js)
- [2026-03-05] 당직/온콜/망막 라벨 명칭 변경 (전공의/교수), 교수진 전화연결 누락 버그 수정, 수술실(OR) 배치 슬롯 4칸으로 확장 (수정파일: app/page.js, app/view/page.js, app/edit/page.js)
- [2026-03-05] 수술실(OR) 슬롯 레이아웃 2x2 변경 및 뷰어/인쇄 페이지 동적 렌더링 적용 (수정파일: app/view/page.js, app/edit/page.js)
- [2026-03-06] 앱 아이콘(favicon.ico) 교체: 기존 ophws_icon.png의 배경을 투명처리하여 적용 (수정파일: app/favicon.ico)
- [2026-03-07] 3단계 권한 시스템(approved/editor/admin) 구현, 비밀번호 제거 후 middleware 기반 접근 통제, 로그아웃 버튼 하단 이동, 가입 승인/구성원 편집 버튼 분리, admin 대시보드 editor 역할 추가 (수정파일: app/page.js, app/edit/page.js, app/settings/page.js, app/admin/users/page.js, middleware.js)
- [2026-03-07] 가입 승인 시스템 구현: 회원가입 정보입력(/register), 승인대기(/pending), 관리자 대시보드(/admin/users) (신규: app/register/page.js, app/pending/page.js, app/admin/users/page.js, supabase_setup.sql)
- [2026-03-07] Supabase Middleware 기반 접근 통제 로직 및 Google 소셜 로그인 페이지 구현 (수정파일: middleware.js, utils/supabase/server.js, app/login/page.js, app/auth/callback/route.js, components/LogoutButton.js, app/page.js)
- [2026-03-07] 관리자 페이지 사용자 삭제 기능 및 최소 관리자 보호 로직 추가, 가입 신청 폼 UI 개선 및 조건부 입력 필드(자기소개/연락처) 추가, 거절 후 재신청 RLS 에러 해결 (수정파일: app/admin/users/page.js, app/register/page.js, app/rejected/page.js, supabase_register_update.sql)
2 0 2 6 - 0 3 - 0 9   2 2 : 3 1   -   G i t   p u s h   e r r o r   r e s o l v e d :   R e m o v e d   g o o g l e _ O A u t h . j s o n   f r o m   h i s t o r y   a n d   u p d a t e d   . g i t i g n o r e . 
 
 2 0 2 6 - 0 3 - 0 9   2 2 : 3 9   -   F i x e d   G o o g l e   l o g i n   r e d i r e c t   U R L   f o r   p r o d u c t i o n . 
 
 2 0 2 6 - 0 3 - 0 9   2 3 : 1 3   -   F o r c e   p u s h e d   v e r i f i e d   p e n d i n g   p a g e   U I   t o   r e s o l v e   g i t   c o n f l i c t . 
 
 2 0 2 6 - 0 3 - 0 9   2 3 : 1 3   -   F o r c e   p u s h e d   v e r i f i e d   p e n d i n g   p a g e   U I   a n d   r e s o l v e d   g i t   c o n f l i c t . 
 
 