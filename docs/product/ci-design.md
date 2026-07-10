# CI 구축 설계서 (front)

> 이 문서는 eis-helper-front(SPA)의 CI 파이프라인 설계를 정의한다.
> 구현: `.github/workflows/ci.yml` (2026-07-10)

## 1. 목적과 원칙

- push/PR마다 lint·타입·빌드가 깨지지 않았음을 보장하는 배포 이전 안전망.
- **시크릿·빌드타임 환경변수 없이 동작**: API를 상대 경로 `/api`로만 호출하는 설계라
  빌드가 환경과 무관하다 (CLAUDE.md "API 호출 구조" 참고). CI에 넣을 비밀값 자체가 없다.

## 2. 브랜치 전략과 파이프라인 매핑

브랜치는 dev → main 2개 + (배포 시) v* 태그. prd 브랜치는 두지 않는다 —
운영 환경이 1개이고, 배포의 명시성은 태그 + 수동 승인(CD)으로 확보한다.

| 단계 | 트리거 | 동작 |
|---|---|---|
| 1 | feature → dev PR, dev push | lint + 타입체크 + 빌드 |
| 2 | dev → main PR | 동일 (required check로 merge 게이트) |
| 3 | main push (merge) | 검증 후 dist/ 배포 후보 보관 |
| 4 | v* 태그 (예정) | CD workflow (미구현) |

backend(API)와 달리 검증 강도 차등이 없다 — 전체 파이프라인이 ~1분이라 나눌 이유가 없다.

## 3. 파이프라인 상세 (단일 job)

```
checkout → setup-node 20 (npm 캐시) → npm ci → npm run lint → npm run build
```

- `npm ci`: lockfile 기준 재현 가능한 설치
- `npm run lint`: oxlint
- `npm run build`: `tsc -b && vite build` — **타입체크가 빌드에 포함**되어 별도 step 불필요
- main push에서만: `dist/`를 GitHub Actions artifact로 보관(14일) — 추후 CD가 이 산출물을
  운영 웹서버(Nginx 정적 경로)에 배치하는 구조로 확장

## 4. 공통 설정

- concurrency: 같은 ref 연속 push 시 이전 실행 취소
- `timeout-minutes: 10`
- 액션 버전 메이저 태그 고정 (checkout@v4, setup-node@v4, upload-artifact@v4)
- Node 20 고정 (로컬 개발 환경과 일치)

## 5. 브랜치 보호 (GitHub 저장소 설정 — 수동)

- main: PR 필수 + required status check = `ci`
- dev: 직접 push 허용 (1인 개발, push에도 CI가 돌아 안전망 유지)

## 6. CD 확장 설계 (운영 인프라 구성 후)

- 트리거: `v*` 태그 push + GitHub Environment 수동 승인
- 동작: build → dist/를 운영 웹서버의 정적 서빙 경로로 배치
- 프런트는 정적 파일이므로 별도 서버 프로세스 배포가 없다 — 파일 교체가 곧 배포

## 7. 실패 정책

- red인 브랜치에는 merge하지 않는다. lint 예외(무시 주석)는 근거 주석 없이 추가하지 않는다.
