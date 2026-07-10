# CI/CD 가이드라인 (front)

> 이 문서는 CI/CD의 **개선 원칙과 적용 시점**을 정의한다 (외부 피드백 검토 반영, 2026-07-10).
> 현재 파이프라인 구조는 [ci-design.md](ci-design.md) 참고.

## 1. 핵심 원칙

1. **한 번 빌드하고, 그 산출물을 배포한다.** main push에서 만든 dist artifact가 배포 후보이며,
   CD는 이를 **재빌드 없이** 운영 웹서버에 배치한다. 배포 직전 재빌드는 "검증된 산출물 = 배포물"
   보증을 깨뜨린다.
2. **산출물은 추적 가능해야 한다.** artifact는 Git commit SHA로 역추적할 수 있어야 한다.
3. **workflow는 최소 권한으로 돈다.** 기본 `permissions: contents: read`.
4. **버전은 고정한다.** Node 메이저 버전 고정(현재 20) + lockfile 기준 설치(`npm ci`) 유지.

## 2. 즉시 적용 항목

| # | 항목 | 내용 |
|---|---|---|
| 1 | main 브랜치 보호 | PR 필수 + required check(`ci`) — GitHub 설정 (docs/task/TODO.md 등록됨) |
| 2 | workflow 최소 권한 | 워크플로 상단 `permissions: contents: read` 명시 |
| 3 | artifact 이름에 SHA | `eis-helper-front-dist-${{ github.sha }}` — 다운로드된 산출물의 커밋 역추적 |

## 3. CD 도입 시 적용 항목

- **main push의 dist artifact를 그대로 배치** — CD workflow에서 재빌드 금지 (원칙 1)
- **main의 concurrency 취소 정책 분리** — PR/dev는 cancel-in-progress 유지, main push는
  취소 없이 완주 (연속 머지가 배포 후보 artifact 생성을 중단시키면 안 됨)
- 배포 기록에 배치한 artifact의 커밋 SHA를 남긴다

## 4. 검토 후 보류 항목 (재검토 시점 명시)

### paths-ignore (docs 변경 시 CI 생략) — 조건부 보류

- 함정: required check와 조합하면 path 필터로 skip된 check가 PR에서 pending으로 남아
  merge가 막힌다. 도입 시 skip에도 성공으로 보고하는 패턴이 함께 필요.
- 현재 CI는 ~1분이라 실행 비용이 문제되지 않으므로 도입하지 않는다.
- 재검토 시점: CI 소요 급증 또는 러너 비용 가시화.

### 테스트 단계 추가 — 재검토 예정

현재 CI는 lint + 타입체크 + 빌드만 있고 컴포넌트/유닛 테스트가 없다 (테스트 코드 자체가 아직 없음).
화면 로직이 늘어나면(이력/분석 화면 등) vitest 도입과 함께 CI에 test step을 추가한다.

## 5. 이 문서의 위치

- 워크플로 변경 시 §1 원칙과 충돌 여부를 먼저 확인한다.
- 적용 항목이 구현되면 ci-design.md에 반영한다.
