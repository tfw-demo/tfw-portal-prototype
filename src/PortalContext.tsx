import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  DEMO_NOW,
  FEATURED,
  getSession,
  getStudent,
  initialData,
  reportForSession,
  type Attendance,
  type PipelineStage,
  type PortalData,
  type ProgressRating,
} from './data'

/** What a mentor fills in on the session report form. */
export interface ReportDraft {
  attendance: Attendance
  covered: string
  next: string
  assignment?: { title: string; dueAt: string }
  progressRating: ProgressRating | null
  privateNote?: string
}

// Adds a report, plus its assignment, and records the session's attendance.
function withReport(data: PortalData, sessionId: string, draft: ReportDraft): PortalData {
  const session = getSession(data, sessionId)
  if (!session || reportForSession(data, sessionId)) return data
  const { attendance, ...report } = draft
  const { studentId, mentorId } = session
  return {
    ...data,
    sessions: data.sessions.map((s) => (s.id === sessionId ? { ...s, attendance } : s)),
    reports: [
      ...data.reports,
      { ...report, id: `r-${sessionId}`, sessionId, studentId, mentorId, submittedAt: DEMO_NOW, files: [] },
    ],
    assignments: report.assignment
      ? [
          ...data.assignments,
          {
            ...report.assignment,
            id: `as-${sessionId}`,
            studentId,
            status: 'not-started',
            assignedInSessionId: sessionId,
          },
        ]
      : data.assignments,
  }
}

interface Portal {
  data: PortalData
  /** Saves a mentor's report in memory, so every view shows it. */
  submitReport: (sessionId: string, draft: ReportDraft) => void
  /** Matches a waiting student with a mentor. */
  assignMentor: (studentId: string, mentorId: string) => void
  /** Moves a mentor applicant to another pipeline column. */
  moveApplicant: (applicantId: string, stage: PipelineStage) => void
  /** Show a short message at the bottom of the screen. */
  toast: (message: string) => void
}

const PortalContext = createContext<Portal | null>(null)

// Holds the one in-memory copy of the mock data. Refreshing the page resets it.
export function PortalProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(initialData)
  const submitReport = useCallback(
    (sessionId: string, draft: ReportDraft) => setData((d) => withReport(d, sessionId, draft)),
    [],
  )
  const assignMentor = useCallback(
    (studentId: string, mentorId: string) =>
      setData((d) => ({
        ...d,
        students: d.students.map((s) =>
          s.id === studentId && s.stage === 'waiting'
            ? { ...s, mentorId, stage: 'matched', matchedOn: DEMO_NOW.slice(0, 10) }
            : s,
        ),
      })),
    [],
  )
  const moveApplicant = useCallback(
    (applicantId: string, stage: PipelineStage) =>
      setData((d) => ({
        ...d,
        applicants: d.applicants.map((a) => (a.id === applicantId ? { ...a, stage } : a)),
      })),
    [],
  )
  const [message, setMessage] = useState<{ text: string } | null>(null)
  const toast = useCallback((text: string) => setMessage({ text }), [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 4000)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <PortalContext.Provider value={{ data, submitReport, assignMentor, moveApplicant, toast }}>
      {children}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-4"
      >
        {message && (
          <p className="rounded-full bg-deep-teal px-6 py-3 font-semibold text-white shadow-lg">
            {message.text}
          </p>
        )}
      </div>
    </PortalContext.Provider>
  )
}

export function usePortal(): Portal {
  const portal = useContext(PortalContext)
  if (!portal) throw new Error('usePortal must be used inside PortalProvider')
  return portal
}

/**
 * Which student the Student and Parent screens show. Normally the featured
 * student; "?student=s-amara" in the address opens someone else.
 */
export function useViewedStudent() {
  const { data } = usePortal()
  const [params] = useSearchParams()
  const requested = getStudent(data, params.get('student') ?? '')
  const student = requested ?? getStudent(data, FEATURED.studentId)!
  const isFeatured = student.id === FEATURED.studentId
  /** Keeps the same student when moving between pages. */
  const link = (path: string) => (isFeatured ? path : `${path}?student=${student.id}`)
  return { student, isFeatured, link }
}
