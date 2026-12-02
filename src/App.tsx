import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { PortalProvider } from './PortalContext'
import About from './pages/About'
import AdminMatching from './pages/AdminMatching'
import AdminOverview from './pages/AdminOverview'
import MentorDashboard from './pages/MentorDashboard'
import MentorPipeline from './pages/MentorPipeline'
import ParentHome from './pages/ParentHome'
import SessionPage from './pages/SessionPage'
import SessionReportForm from './pages/SessionReportForm'
import StudentDashboard from './pages/StudentDashboard'

// Every screen in the prototype. Hash routing (#/admin) works on GitHub Pages.
export default function App() {
  return (
    <HashRouter>
      <PortalProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/admin" replace />} />

            <Route path="student" element={<StudentDashboard />} />
            <Route path="student/sessions/:sessionNumber?" element={<SessionPage />} />

            <Route path="parent" element={<ParentHome />} />
            <Route path="parent/sessions/:sessionNumber?" element={<SessionPage />} />

            <Route path="mentor" element={<MentorDashboard />} />
            <Route path="mentor/report/:sessionId?" element={<SessionReportForm />} />

            <Route path="admin" element={<AdminOverview />} />
            <Route path="admin/matching" element={<AdminMatching />} />
            <Route path="admin/pipeline" element={<MentorPipeline />} />

            <Route path="about" element={<About />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Routes>
      </PortalProvider>
    </HashRouter>
  )
}
