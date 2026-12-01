import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import CourseView, { CourseLandingRedirect } from './pages/CourseView'
import ExamPage from './pages/ExamPage'
import AppLayout from './components/layout/AppLayout'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/course/:id" element={<CourseView />}>
        <Route index element={<CourseLandingRedirect />} />
        <Route path=":unitId" element={<AppLayout />} />
        <Route path="exam/:examId" element={<ExamPage />} />
      </Route>
    </Routes>
  )
}

export default App
