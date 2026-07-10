import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProblems } from '../api/eisApi'
import { ApiError } from '../api/client'
import type { ProblemResponse } from '../api/types'

export default function ProblemListPage() {
  const [problems, setProblems] = useState<ProblemResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getProblems()
      .then(setProblems)
      .catch((err: unknown) => setError(err instanceof ApiError ? err.message : '문제 목록을 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="status-message">문제 목록을 불러오는 중...</p>
  if (error) return <p className="status-message error">{error}</p>

  return (
    <section>
      <h2>문제 목록</h2>
      <p className="hint">문제를 선택해 답안을 작성하면 채점 기준 기반 예상 점수를 확인할 수 있습니다.</p>
      <ul className="problem-list">
        {problems.map((problem) => (
          <li key={problem.id}>
            <Link to={`/problems/${problem.id}`} className="problem-card">
              <div className="problem-card-meta">
                <span className="badge">{problem.subject}</span>
                <span className="badge badge-muted">{problem.category}</span>
                <span className="badge badge-score">{problem.totalScore}점</span>
              </div>
              <p className="problem-card-question">{problem.questionText}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
