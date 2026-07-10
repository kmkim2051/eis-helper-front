import type { AnswerSubmitResponse } from '../api/types'

interface Props {
  result: AnswerSubmitResponse
  onRetry: () => void
}

// 점수는 "예상 점수"로만 표기한다 — 확정 표현 금지 (CLAUDE.md UI 표현 원칙)
export default function ScoringResultView({ result, onRetry }: Props) {
  return (
    <div className="scoring-result">
      <div className="score-summary">
        <span className="score-label">채점 기준 기반 예상 점수</span>
        <span className="score-value">
          {result.score} <span className="score-total">/ {result.totalScore}점</span>
        </span>
      </div>

      <KeywordGroup
        title="인정된 키워드"
        tone="matched"
        keywords={result.matchedKeywords}
        emptyText="인정된 키워드가 없습니다."
      />
      {result.partialKeywords.length > 0 && (
        <KeywordGroup title="부분 인정" tone="partial" keywords={result.partialKeywords} />
      )}
      <KeywordGroup
        title="누락된 채점 기준"
        tone="missing"
        keywords={result.missingKeywords}
        emptyText="누락된 기준이 없습니다."
      />

      <div className="recommended-answer">
        <h3>추천 답안</h3>
        <p>{result.recommendedAnswer}</p>
      </div>

      <button type="button" onClick={onRetry}>
        다시 풀기
      </button>
    </div>
  )
}

function KeywordGroup({
  title,
  tone,
  keywords,
  emptyText,
}: {
  title: string
  tone: 'matched' | 'partial' | 'missing'
  keywords: string[]
  emptyText?: string
}) {
  return (
    <div className="keyword-group">
      <h3>{title}</h3>
      {keywords.length === 0 ? (
        <p className="hint">{emptyText}</p>
      ) : (
        <ul className={`keyword-chips ${tone}`}>
          {keywords.map((keyword) => (
            <li key={keyword}>{keyword}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
