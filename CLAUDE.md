# eis-helper-front

정보보안기사 실기 주관식 채점 서비스(eis-helper)의 프론트엔드. Vite + React + TypeScript SPA.

## 독립성 원칙

이 repo는 backend repo(eis-helper) 파일을 읽지 않고도 개발 가능해야 한다.

- API 계약은 `docs/api-contract.md`(스냅샷)만 참조한다.
- **계약 변경 시 세 가지를 한 세트로 갱신한다: api-contract.md + TypeScript 응답/요청 타입 + API client.** 문서만 고치고 코드를 남겨두지 않는다.
- backend 코드/문서에 의존하는 링크나 상대 경로 참조를 만들지 않는다.

## API 호출 구조

- API는 항상 **상대 경로 `/api/...`로 호출**한다. base URL 하드코딩/환경변수 분기 금지.
- 로컬 개발: vite dev proxy(vite.config.ts)가 `/api`를 backend(기본 localhost:8080)로 전달 — CORS 불필요.
- 운영: 프런트와 백엔드를 같은 도메인으로 노출하고 리버스 프록시(Nginx/Ingress/API Gateway/LB 등)가 `/api`만 backend로 라우팅 — 역시 CORS 불필요. vite proxy는 이 구조의 로컬 대응물이다.

## .env 관리 정책

- 기본 설정으로는 env 파일이 필요 없다 (상대 경로 호출 + proxy 기본 target).
- 개인 오버라이드(예: backend 포트 변경)는 `.env.development.local`(git 미추적)에 `VITE_PROXY_TARGET`으로.
- 커밋되는 env 파일에 비밀값 금지. 정책 상세는 `.env.example` 참고.

## 작업 관리

- `docs/task/TODO.md`(할 일) + `docs/task/DONE.md`(완료 기록, 결정 사항 포함) — `/task`, `/catch-up` 스킬 사용
- 작업 완료 시 DONE.md에 변경/결정/남은 것을 기록한다 (backend와 동일한 컨벤션)

## 커밋 규칙

- 사용자가 직접 검토 후 커밋한다. 명시적으로 요청받을 때만 커밋할 것.
- 커밋 메시지: `[feat]/[fix]/[docs]/[chore]` prefix + 한국어 본문

## UI 표현 원칙

- 점수는 반드시 "예상 점수"로 표기한다. "실제 점수", "합격 보장" 같은 확정 표현 금지.
- 채점 결과는 "채점 기준 기반 예상 결과"임을 사용자가 알 수 있게 한다.

## 실행

- `npm run dev` — 개발 서버 (기본 5173), `/api`는 proxy로 backend에 전달
- backend가 로컬 8080에서 떠 있어야 API 연동 동작 (다른 포트면 `.env.development.local`에 `VITE_PROXY_TARGET` 설정)
