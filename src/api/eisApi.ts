import { request } from './client'
import type { AnswerSubmitRequest, AnswerSubmitResponse, ProblemResponse } from './types'

export function getProblems(): Promise<ProblemResponse[]> {
  return request<ProblemResponse[]>('/api/problems')
}

export function getProblem(problemId: number): Promise<ProblemResponse> {
  return request<ProblemResponse>(`/api/problems/${problemId}`)
}

export function submitAnswer(body: AnswerSubmitRequest): Promise<AnswerSubmitResponse> {
  return request<AnswerSubmitResponse>('/api/answers/submit', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
