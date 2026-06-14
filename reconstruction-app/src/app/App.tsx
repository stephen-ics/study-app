import { Navigate, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from '../components/ErrorBoundary'
import { PomodoroRoute } from '../routes/PomodoroRoute'

function PomodoroRouteElement() {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('__phase6_error')) {
    throw new Error('Forced local reconstruction error')
  }

  return <PomodoroRoute />
}

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/p" element={<PomodoroRouteElement />} />
        <Route path="*" element={<Navigate to="/p" replace />} />
      </Routes>
    </ErrorBoundary>
  )
}
