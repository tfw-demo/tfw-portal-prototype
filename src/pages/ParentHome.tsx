import { Link } from 'react-router-dom'
import AttendancePill from '../components/AttendancePill'
import { Button, Card, PageHeader, Pill } from '../components/ui'
import ViewingNotice from '../components/ViewingNotice'
import {
  attendanceSummary,
  checkpointLabel,
  completedSessions,
  familyAlerts,
  mentorName,
  mentorOf,
  nextCheckpoint,
  nextSession,
  parentOf,
  reportForSession,
  TOTAL_SESSIONS,
} from '../data'
import { formatDate, formatDateTime } from '../lib/format'
import { usePortal, useViewedStudent } from '../PortalContext'

export default function ParentHome() {
  const { data, toast } = usePortal()
  const { student, link } = useViewedStudent()
  const parent = parentOf(data, student.id)
  const mentor = mentorOf(data, student)
  const alerts = familyAlerts(data, student.id)
  const attendance = attendanceSummary(data, student.id)
  const checkpoint = nextCheckpoint(student)
  const next = nextSession(data, student.id)
  const sessions = completedSessions(data, student.id).reverse()
  const contact = () => toast('Demo only: this would send a message to TFW.')

  return (
    <div className="space-y-6">
      <ViewingNotice />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          eyebrow={`Welcome, ${parent?.firstName}`}
          title={`${student.firstName}’s progress`}
          intro={mentor ? `${student.project.title}, with ${mentorName(mentor)}` : student.project.title}
        />
        <Button onClick={contact} variant="secondary">Contact TFW</Button>
      </div>

      {alerts.map((a) => (
        <div key={a.kind + a.message} role="alert" className="rounded-2xl border-l-8 border-coral bg-coral/30 p-5">
          <p className="text-lg font-bold">{a.kind === 'no-show' ? 'Missed session' : 'Missed deadline'}</p>
          <p className="text-lg">{a.message}</p>
          <p className="mt-1">Questions, or need help getting back on track? Contact TFW any time.</p>
        </div>
      ))}

      {student.stage === 'waiting' ? (
        <Card title="Finding a mentor">
          <p className="text-lg text-twilight">
            TFW is choosing a mentor for {student.firstName}. Progress and reports will appear here
            once sessions begin.
          </p>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-3">
            <Card title="Sessions">
              <p className="text-3xl font-extrabold">{attendance.total} of {TOTAL_SESSIONS} done</p>
              <div
                role="progressbar"
                aria-label="Sessions done"
                aria-valuenow={attendance.total}
                aria-valuemin={0}
                aria-valuemax={TOTAL_SESSIONS}
                className="mt-3 h-3 overflow-hidden rounded-full bg-moss/20"
              >
                <div className="h-full bg-bayside" style={{ width: `${(attendance.total / TOTAL_SESSIONS) * 100}%` }} />
              </div>
              <p className="mt-3 text-twilight">
                {next ? `Next: ${formatDateTime(next.startsAt)}` : student.stage === 'complete' ? 'Fellowship complete' : 'First session not scheduled yet'}
              </p>
            </Card>
            <Card title="Next checkpoint">
              {checkpoint ? (
                <>
                  <p className="text-xl font-bold">{checkpointLabel(checkpoint.session)}</p>
                  <p className="mb-3 text-twilight">Session {checkpoint.session}</p>
                  {checkpoint.status === 'behind' && <Pill tone="warning">Behind</Pill>}
                  {checkpoint.status === 'due' && <Pill tone="attention">Feedback needed</Pill>}
                  {checkpoint.status === 'upcoming' && (
                    <Pill tone={next?.number === checkpoint.session ? 'attention' : 'quiet'}>
                      {next?.number === checkpoint.session ? 'Up next' : 'Upcoming'}
                    </Pill>
                  )}
                </>
              ) : (
                <p className="text-xl font-bold">All checkpoints complete</p>
              )}
            </Card>
            <Card title="Attendance">
              {attendance.total === 0 ? (
                <p className="text-twilight">No sessions yet.</p>
              ) : (
                <>
                  <p className="text-3xl font-extrabold">{attendance.attended} of {attendance.total} attended</p>
                  <p className="mt-3 text-twilight">
                    {attendance.noShows === 0 ? 'No missed sessions' : `${attendance.noShows} missed`}
                    {attendance.rescheduled > 0 && `, ${attendance.rescheduled} rescheduled`}
                  </p>
                </>
              )}
            </Card>
          </div>

          <Card title="Session reports">
            {sessions.length === 0 ? (
              <p className="text-twilight">The first report will appear here after Session 1.</p>
            ) : (
              <ul className="divide-y divide-moss/20">
                {sessions.map((s) => {
                  const report = reportForSession(data, s.id)
                  return (
                    <li key={s.id}>
                      <Link
                        to={link(`/parent/sessions/${s.number}`)}
                        className="-mx-3 block rounded-xl px-3 py-4 hover:bg-paper"
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-lg font-bold">Session {s.number}</span>
                          <span className="text-twilight">{formatDate(s.startsAt)}</span>
                          <AttendancePill session={s} />
                        </div>
                        <p className="mt-1 line-clamp-2 text-twilight">
                          {report ? report.covered : 'Report not in yet.'}
                        </p>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  )
}
