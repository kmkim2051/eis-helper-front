# DONE

## 2026-07-09 front repo 초기 구성
- 변경:
    - Vite + React + TypeScript 스캐폴딩 (create-vite react-ts 템플릿)
    - docs/api-contract.md 신규 — backend Phase 1 API 3종(문제 목록/상세, 답안 제출) 스냅샷, 에러 포맷(RFC 7807)과 예정 확장(Phase 3 feedback, Phase 4 history) 포함
    - docs/task/TODO.md·DONE.md, CLAUDE.md, .claude/skills(task, catch-up, diagram — backend에서 범용 스킬만 복사)
    - .env.development/.env.example — VITE_API_BASE_URL
- 결정:
    - 프레임워크는 Vite + React + TS — 순수 API 소비 SPA라 Next.js의 서버 기능(SSR/라우트 핸들러)이 불필요, 빌드 산출물이 정적 파일이라 배포도 단순
    - backend repo 메타데이터에 의존하지 않는 독립 repo로 구성 — API 계약은 api-contract.md 스냅샷으로 관리(원본은 backend 구현), 계약 변경 시 스냅샷 갱신
    - backend 스킬 중 api-review(Spring 전용)·oop-check(Java 전용)는 복사하지 않음
    - 점수 확정 표현 금지 원칙(backend engineering-guidelines)을 CLAUDE.md UI 표현 원칙으로 이관
- 검증: npm install 후 npm run build 통과
- 남은 것: TODO 목록대로 API 클라이언트부터 착수. backend CORS 설정 필요(backend TODO 등록)

## 2026-07-10 API 호출 구조·env 정책 정리 (외부 피드백 반영)
- 변경:
    - vite.config.ts에 dev proxy 추가 — /api를 backend(기본 localhost:8080)로 전달, VITE_PROXY_TARGET(.env.development.local)로 오버라이드 가능
    - .env.development 삭제, .env.example을 env 관리 정책 문서로 재작성
    - CLAUDE.md에 "API 호출 구조"·".env 관리 정책" 섹션 추가, api-contract.md 헤더에 계약 변경 시 동기화 세트 명시
- 결정:
    - CORS를 사용하지 않는 구조로 확정 — 로컬은 vite proxy로 same-origin화, 운영은 프런트/백엔드를 같은 도메인으로 노출하고 리버스 프록시(Nginx/Ingress/API Gateway/CDN rewrite/LB path routing 중 택1)가 /api만 backend로 라우팅. vite proxy는 운영 구조의 로컬 대응물
    - API는 항상 상대 경로 /api로 호출, base URL 하드코딩/환경변수 분기 금지 — VITE_API_BASE_URL 제거
    - env 정책: 기본은 env 파일 불필요, 개인 오버라이드는 *.local(git 미추적)만, 커밋되는 env 파일에 비밀값 금지
    - API 계약 변경 시 api-contract.md + TypeScript 타입 + API client를 한 세트로 갱신 (문서만 고치는 것 금지)
- 검증: npm run build 통과
- 남은 것: backend TODO의 CORS 항목은 불필요해져 배포 라우팅 결정 노트로 교체

## 2026-07-10 MVP 핵심 루프 구현 (backend Phase 1 범위 전체)
- 변경:
    - src/api 신규 — types.ts(api-contract.md와 1:1 대응), client.ts(fetch 래퍼 + ApiError, RFC 7807 파싱), eisApi.ts(getProblems/getProblem/submitAnswer)
    - src/pages 신규 — ProblemListPage(목록), ProblemSolvePage(본문+답안 제출), ScoringResultView(예상 점수/키워드/추천 답안)
    - App.tsx 라우팅( / , /problems/:id , 404) + react-router-dom 도입, main.tsx BrowserRouter
    - index.css 전면 재작성(경량 커스텀 CSS), Vite 템플릿 데모(App.css/assets/icons) 제거, index.html title·lang 정리, package name 수정
- 결정:
    - react-router-dom 도입 — URL 기반 라우팅이라야 Nginx SPA fallback 구조(system-architecture.md)와 대응되고 새로고침/공유가 동작
    - 채점 결과는 별도 페이지가 아닌 풀이 페이지 내 상태로 표시 (TODO 계획대로), "다시 풀기"로 초기화
    - CSS 프레임워크 미도입 — 화면 2개 규모에 의존성 불필요, 경량 커스텀 CSS로 시작
    - 네트워크 실패(fetch 예외)는 ApiError(status 0)로 통일 — 화면은 ApiError.message만 노출하면 됨
    - 점수 표기는 "채점 기준 기반 예상 점수" + footer 고지 (확정 표현 금지 원칙 적용)
    - 로컬 127.0.0.1:8080이 다른 프로세스에 선점되어 backend를 18080으로 기동 — 설계해둔 escape hatch(.env.development.local의 VITE_PROXY_TARGET=http://localhost:18080, git 미추적) 사용
- 검증: npm run build(tsc 포함)·oxlint 통과. backend(18080)+vite dev 동시 기동 후 proxy 경유 E2E — 목록 3문제, SPA fallback, CSRF 문제 제출(2/5점, matched 2개), 404 ProblemDetail 응답 확인
- 남은 것: CI 구축, 이력/분석 화면(backend Phase 4 이후)

## 2026-07-10 CI 구축
- 변경: .github/workflows/ci.yml 신규 — dev/main push + PR 시 npm ci → lint(oxlint) → build(tsc -b 포함). docs/product/ci-design.md 설계서 작성
- 결정:
    - 시크릿·빌드타임 env 불필요 (상대 경로 /api 설계 덕분)
    - main push 시 dist/를 배포 후보 artifact로 보관(14일) — 추후 CD에서 EC2 배치에 사용
    - 브랜치 전략은 backend와 동일: dev → main + v* 태그 (prd 브랜치 없음, backend DONE 참고)
- 검증: YAML 파싱 검증 — 실제 green은 push 후 확인
- 남은 것: push 후 green 확인, main 브랜치 보호 설정(직접)

## 2026-07-10 ci-guideline.md 작성 (CI 외부 피드백 중 front 해당분 반영)
- 변경: docs/product/ci-guideline.md 신규, TODO에 CI 개선 2건 등록
- 결정:
    - front 적용 항목: 빌드 1회·동일 dist 배포(CD 재빌드 금지), artifact 이름 SHA 포함, permissions: contents: read, CD 시 main concurrency 취소 분리
    - backend 전용 항목(MariaDB 버전, ci 프로파일, plain jar)은 제외 — 독립 문서라 backend 문서 참조 없이 자기완결로 작성
    - paths-ignore는 required check pending 함정 문서화 후 조건부 보류 (backend와 동일 결론)
    - 테스트 단계(vitest)는 테스트 코드 자체가 없어 화면 로직 증가 시점에 도입 예정으로 기록
- 검증: 문서 작업
- 남은 것: main 브랜치 보호 설정(직접), CI 개선 2건 적용

## 2026-07-10 CI 개선 2건 적용 (ci-guideline.md §2)
- 변경: workflow에 permissions: contents: read 명시, main push artifact 이름에 SHA 포함(eis-helper-front-dist-<sha>)
- 검증: YAML 파싱 검증
- 남은 것: 브랜치 보호 설정(직접)

## 2026-07-10 브랜치 보호(ruleset) 설정 및 첫 dev→main merge (사용자 직접)
- 변경: GitHub ruleset — main에 PR 필수 + required check(ci). 첫 dev→main PR merge로 main 동기화
- 검증: required check 하에 merge 성공, main push로 dist artifact 첫 생성
