import type { ProblemDetail } from './types'

// backend 에러(RFC 7807)를 상태코드/메시지와 함께 던지는 예외.
// 화면에서는 err instanceof ApiError로 구분해 detail을 그대로 노출할 수 있다.
export class ApiError extends Error {
  readonly status: number
  readonly problemDetail?: ProblemDetail

  constructor(status: number, message: string, problemDetail?: ProblemDetail) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.problemDetail = problemDetail
  }
}

// 항상 상대 경로 /api로 호출한다 (base URL 없음).
// dev는 vite proxy, 운영은 동일 도메인 리버스 프록시가 backend로 라우팅한다.
export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(path, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
    })
  } catch {
    throw new ApiError(0, '서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.')
  }

  if (!response.ok) {
    const problemDetail = await parseProblemDetail(response)
    const message =
      problemDetail?.detail ?? problemDetail?.title ?? `요청이 실패했습니다 (${response.status})`
    throw new ApiError(response.status, message, problemDetail)
  }
  return (await response.json()) as T
}

async function parseProblemDetail(response: Response): Promise<ProblemDetail | undefined> {
  try {
    return (await response.json()) as ProblemDetail
  } catch {
    return undefined
  }
}
