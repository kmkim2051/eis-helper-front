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
