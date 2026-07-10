// docs/api-contract.md와 1:1 대응. 계약 변경 시 문서 + 이 타입 + client를 한 세트로 갱신한다.

export type Subject = 'APPLICATION' | 'NETWORK' | 'SYSTEM' | 'GENERAL' | 'MANAGEMENT_LAW'

export type AnswerType =
  | 'DEFINITION'
  | 'LISTING'
  | 'PROCEDURE'
  | 'EXPLANATION'
  | 'COMPARISON'
  | 'MIXED'

export interface ProblemResponse {
  id: number
  subject: Subject
  category: string
  questionText: string
  totalScore: number
  answerType: AnswerType
}

export interface AnswerSubmitRequest {
  problemId: number
  answerText: string
}

export interface AnswerSubmitResponse {
  problemId: number
  score: number
  totalScore: number
  matchedKeywords: string[]
  partialKeywords: string[]
  missingKeywords: string[]
  recommendedAnswer: string
}

// RFC 7807 ProblemDetail — backend의 모든 에러 응답 형식
export interface ProblemDetail {
  status: number
  title: string
  detail?: string
  instance?: string
}
