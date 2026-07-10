import { Link, Route, Routes } from 'react-router-dom'
import ProblemListPage from './pages/ProblemListPage'
import ProblemSolvePage from './pages/ProblemSolvePage'

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/">
          <h1>EIS Helper</h1>
        </Link>
        <p>정보보안기사 실기 주관식 채점 도우미</p>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<ProblemListPage />} />
          <Route path="/problems/:problemId" element={<ProblemSolvePage />} />
          <Route path="*" element={<p className="status-message">페이지를 찾을 수 없습니다.</p>} />
        </Routes>
      </main>
      <footer className="app-footer">
        채점 결과는 채점 기준 기반 <strong>예상 점수</strong>이며 실제 시험 점수와 다를 수 있습니다.
      </footer>
    </div>
  )
}
