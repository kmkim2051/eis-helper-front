# eis-helper-front

정보보안기사 실기 주관식 채점 서비스의 프론트엔드 SPA.

사용자가 문제를 풀고 답안을 제출하면, 채점 기준 기반 **예상 점수**와 인정/누락 키워드, 추천 답안을 보여준다.
채점 엔진과 API는 별도 backend repo(eis-helper, Spring Boot)가 제공한다.

## 기술 스택

- Vite + React + TypeScript

## 실행

```bash
npm install
npm run dev        # http://localhost:5173
```

API 연동에는 backend가 로컬에서 떠 있어야 한다. base URL은 `.env.development`의
`VITE_API_BASE_URL`(기본 `http://localhost:8080`)로 설정한다.

## 문서

- [docs/api-contract.md](docs/api-contract.md) — backend API 계약 스냅샷 (이 repo의 유일한 backend 참조점)
- [docs/task/TODO.md](docs/task/TODO.md) / [DONE.md](docs/task/DONE.md) — 작업 목록과 결정 기록
