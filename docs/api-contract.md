# API 계약 (스냅샷)

> 이 문서는 backend(eis-helper)가 제공하는 API의 스냅샷이다.
> 원본(source of truth)은 backend 구현이며, 계약이 바뀌면 **이 문서 + TypeScript 타입 정의 + API client를 한 세트로 갱신한다.**
> 마지막 동기화: 2026-07-09 (backend Phase 1 완료 시점)

- 호출 경로: 항상 상대 경로 `/api/...` (base URL 없음). 로컬은 vite proxy, 운영은 동일 도메인 리버스 프록시가 `/api`를 backend로 라우팅한다 — 구조 상세는 CLAUDE.md "API 호출 구조" 참고
- 에러 응답은 전부 RFC 7807 ProblemDetail 형식: `{ "status": 404, "title": "Not Found", "detail": "...", "instance": "/api/..." }`

## GET /api/problems — 문제 목록

응답 200:

```json
[
  {
    "id": 1,
    "subject": "APPLICATION",
    "category": "SQL_INJECTION",
    "questionText": "SQL Injection 공격의 원리와 대응 방안을 설명하시오. [6점]",
    "totalScore": 6,
    "answerType": "EXPLANATION"
  }
]
```

- `subject`: `APPLICATION | NETWORK | SYSTEM | GENERAL | MANAGEMENT_LAW` (현재 데이터는 APPLICATION만)
- `answerType`: `DEFINITION | LISTING | PROCEDURE | EXPLANATION | COMPARISON | MIXED`
- 채점 기준/해설/추천 답안은 정답 유출 방지를 위해 조회 응답에 없음 (추천 답안은 제출 응답에서만)

## GET /api/problems/{problemId} — 문제 상세

- 응답 200: 목록과 동일한 단건 객체 (현재 필드 동일, 추후 분리 가능)
- 응답 404: 없는 problemId

## POST /api/answers/submit — 답안 제출 및 채점

요청:

```json
{ "problemId": 1, "answerText": "PreparedStatement를 사용하고 입력값을 검증한다." }
```

- `problemId` 필수, `answerText` 필수(공백만은 불가) — 위반 시 400

응답 200:

```json
{
  "problemId": 1,
  "score": 5,
  "totalScore": 6,
  "matchedKeywords": ["입력값에 SQL 구문 삽입", "PreparedStatement", "입력값 검증"],
  "partialKeywords": [],
  "missingKeywords": ["DB 권한 최소화 또는 에러 메시지 노출 제한"],
  "recommendedAnswer": "SQL Injection은 사용자 입력값에 악의적인 SQL 구문을 삽입하여 ..."
}
```

- `score`는 **예상 점수**다. UI에서 "실제 점수"처럼 확정 표현하면 안 됨 (backend engineering-guidelines 원칙)
- `matchedKeywords`: 답안에서 실제 인정된 키워드 표기
- `partialKeywords`: 부분 인정 기준. **Phase 1에서는 항상 빈 배열** (Phase 2 LLM 판정 도입 시 채워짐) — UI는 빈 배열을 정상 케이스로 처리
- `missingKeywords`: 누락된 채점 기준의 내용(기준 단위 문장)
- 응답 404: 없는 problemId / 응답 400: 검증 실패

## 예정된 확장 (backend roadmap)

- Phase 3: 제출 응답에 `feedback`(자연어 피드백) 필드 추가 예정
- Phase 4: `GET /api/answers/history`, `GET /api/analysis/weakness`
