# TODO

## 진행 중

## 대기

MVP 핵심 루프 (문제 목록 → 풀이 → 채점 결과) 우선순위 순:

- [ ] API 클라이언트 모듈 — fetch 래퍼 + docs/api-contract.md 기준 응답 타입 정의, 상대 경로 /api 호출(base URL 없음, dev는 vite proxy), RFC 7807 ProblemDetail 에러 파싱 공통 처리
- [ ] 라우팅 구성 — 목록(/)·풀이(/problems/:id) 2페이지, react-router 도입 여부 결정 (결과는 풀이 페이지 내 상태로 시작)
- [ ] 문제 목록 화면 — GET /api/problems, 과목/배점 표시, 클릭 시 풀이 화면 이동
- [ ] 문제 풀이 화면 — 문제 본문 + 답안 입력 textarea + 제출 (POST /api/answers/submit), 빈 답안 방지, 제출 중 상태 처리
- [ ] 채점 결과 표시 — 예상 점수(확정 표현 금지), matched/partial/missing 키워드 구분 표시(partial은 Phase 1 동안 빈 배열 정상 처리), 추천 답안 표시
- [ ] Vite 템플릿 데모 코드 정리 — App.tsx/샘플 CSS/로고 제거

참고: CORS는 사용하지 않는 구조로 결정 — 로컬은 vite proxy, 운영은 동일 도메인 /api 리버스 프록시 라우팅 (CLAUDE.md "API 호출 구조")
