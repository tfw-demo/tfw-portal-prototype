import { Navigate, useLocation, useParams } from 'react-router-dom'
import AttendancePill from '../components/AttendancePill'
import ButtonLink from '../components/ButtonLink'
import { Card, FileChip, PageHeader, Pill } from '../components/ui'
import ViewingNotice from '../components/ViewingNotice'
import {
  checkpointLabel,
  completedSessions,
  DEMO_NOW,
  mentorName,
  mentorOf,
  reportDueAt,
  reportForSession,
  sessionsFor,
  TOTAL_SESSIONS,
} from '../data'
import { formatDateTime, formatLongDate, formatTime } from '../lib/format'
import { usePortal, useViewedStudent } from '../PortalContext'

// Shared by the Student and Parent views. With no session number in the
// address, opens the most recent session that has happened.
export default function SessionPage() {
  const { sessionNumber } = useParams()
  const { pathname } = useLocation()
  const { data } = usePortal()
  const { student, link } = useViewedStudent()
  const base = pathname.startsWith('/parent') ? '/parent' : '/student'
  const sessions = sessionsFor(data, student.id)

  if (sessions.length === 0) {
    return (
      <div className="space-y-6">
        <ViewingNotice />
        <PageHeader eyebrow="Research Fellowship" title="Sessions" />
        <Card>
          <p className="text-lg text-twilight">
            {student.mentorId
              ? 'The first session hasn’t been scheduled yet.'
              : 'Sessions will be scheduled once a mentor is assigned.'}
</p>
        </Card>
      </div>
    )
  }

  const session = sessions.find((s) => String(s.number) === sessionNumber)
  if (!session) {
    const latest = completedSessions(data, student.id).at(-1)?.number ?? 1
    return <Navigate to={link(`${base}/sessions/${latest}`)} replace />
  }

  const n = session.number
  const mentor = mentorOf(data, student)
  const report = reportForSession(data, session.id)
  const checkpoint = checkpointLabel(n)

  return (
    <div className="space-y-6">
      <ViewingNotice />
      <PageHeader
        eyebrow={`${student.firstName}’s Research Fellowship`}
        title={`Session ${n} of ${TOTAL_SESSIONS}`}
        intro={checkpoint && `Checkpoint: ${checkpoint}`}
      />

      <Card>
        <dl className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <dt className="text-twilight">Date</dt>
            <dd className="font-bold">{formatLongDate(session.startsAt)}</dd>
            <dd>{formatTime(session.startsAt)}</dd>
          </div>
          <div>
            <dt className="text-twilight">Length</dt>
            <dd className="font-bold">{session.durationMinutes} minutes</dd>
          </div>
          <div>
            <dt className="text-twilight">Mentor</dt>
            <dd className="font-bold">{mentor && mentorName(mentor)}</dd>
          </div>
          <div>
            <dt className="mb-1 text-twilight">Attendance</dt>
            <dd><AttendancePill session={session} /></dd>
            {session.rescheduledFrom && (
              <dd className="mt-2 text-twilight">Moved from {formatDateTime(session.rescheduledFrom)}</dd>
            )}
          </div>
        </dl>
      </Card>

      {report ? (
        <Card title="Session report">
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lagoon-dark">What we covered</h3>
              <p className="mt-1 max-w-3xl text-lg">{report.covered}</p>
            </div>
            <div>
              <h3 className="font-bold text-lagoon-dark">What’s next</h3>
              <p className="mt-1 max-w-3xl text-lg">{report.next}</p>
            </div>
            {report.assignment && (
              <div className="rounded-xl bg-paper p-4">
                <h3 className="font-bold text-lagoon-dark">Assignment</h3>
                <p className="mt-1 text-lg font-semibold">{report.assignment.title}</p>
                <p className="text-twilight">Due {formatDateTime(report.assignment.dueAt)}</p>
              </div>
            )}
            {report.files.length > 0 && (
              <div>
                <h3 className="mb-2 font-bold text-lagoon-dark">Shared files</h3>
                <div className="flex flex-wrap gap-3">
                  {report.files.map((f) => <FileChip key={f.name} file={f} />)}
                </div>
              </div>
            )}
          </div>
        </Card>
      ) : session.status === 'completed' ? (
        <Card title="Session report" aside={<Pill tone="attention">Not in yet</Pill>}>
          <p className="text-lg text-twilight">
            {mentor && mentorName(mentor)}’s report will appear here once it’s submitted. It{' '}
            {Date.parse(reportDueAt(session)) < Date.parse(DEMO_NOW) ? 'was' : 'is'} due by{' '}
            {formatDateTime(reportDueAt(session))}.
          </p>
        </Card>
      ) : (
        <Card title="Session report">
          <p className="text-lg text-twilight">This session hasn’t happened yet. The report will appear here afterward.</p>
        </Card>
      )}

      <nav aria-label="Sessions" className="flex flex-wrap justify-between gap-3">
        {n > 1 ? (
          <ButtonLink to={link(`${base}/sessions/${n - 1}`)} variant="secondary">← Session {n - 1}</ButtonLink>
        ) : <span />}
        {n < TOTAL_SESSIONS && (
          <ButtonLink to={link(`${base}/sessions/${n + 1}`)} variant="secondary">Session {n + 1} →</ButtonLink>
        )}
      </nav>
    </div>
  )
}
