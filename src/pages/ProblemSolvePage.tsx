import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProblem, submitAnswer } from '../api/eisApi'
import { ApiError } from '../api/client'
import type { AnswerSubmitResponse, ProblemResponse } from '../api/types'
import ScoringResultView from './ScoringResultView'

export default function ProblemSolvePage() {
  const { problemId } = useParams()
  const id = Number(problemId)

  const [problem, setProblem] = useState<ProblemResponse | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [answerText, setAnswerText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [result, setResult] = useState<AnswerSubmitResponse | null>(null)

  useEffect(() => {
    getProblem(id)
      .then(setProblem)
      .catch((err: unknown) =>
        setLoadError(err instanceof ApiError ? err.message : '문제를 불러오지 못했습니다.'),
      )
  }, [id])

  const handleSubmit = async () => {
    setSubmitting(true)
    setSubmitError(null)
    try {
      setResult(await submitAnswer({ problemId: id, answerText }))
    } catch (err: unknown) {
      setSubmitError(err instanceof ApiError ? err.message : '채점 요청에 실패했습니다.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRetry = () => {
    setResult(null)
    setAnswerText('')
    setSubmitError(null)
  }

  if (loadError) {
    return (
      <section>
        <p className="status-message error">{loadError}</p>
        <Link to="/">← 문제 목록으로</Link>
      </section>
    )
  }
  if (!problem) return <p className="status-message">문제를 불러오는 중...</p>

  return (
    <section>
      <Link to="/" className="back-link">
        ← 문제 목록
      </Link>
      <div className="problem-card-meta">
        <span className="badge">{problem.subject}</span>
        <span className="badge badge-muted">{problem.category}</span>
        <span className="badge badge-score">{problem.totalScore}점</span>
      </div>
      <h2 className="question-text">{problem.questionText}</h2>

      {result === null ? (
        <div className="answer-form">
          <textarea
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            placeholder="답안을 서술형으로 작성하세요"
            rows={8}
            disabled={submitting}
          />
          {submitError && <p className="status-message error">{submitError}</p>}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || answerText.trim().length === 0}
          >
            {submitting ? '채점 중...' : '제출하고 채점받기'}
          </button>
        </div>
      ) : (
        <ScoringResultView result={result} onRetry={handleRetry} />
      )}
    </section>
  )
}
