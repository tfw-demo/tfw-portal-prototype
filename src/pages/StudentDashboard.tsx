import ButtonLink from '../components/ButtonLink'
import MilestoneTracker from '../components/MilestoneTracker'
import { Avatar, Button, Card, PageHeader, Pill } from '../components/ui'
import ViewingNotice from '../components/ViewingNotice'
import {
  getSession,
  isOverdue,
  latestReport,
  mentorName,
  mentorOf,
  nextSession,
  openAssignments,
  SESSION_RULES,
} from '../data'
import { formatDate, formatDateTime, formatLongDate, formatTime, relativeDay } from '../lib/format'
import { usePortal, useViewedStudent } from '../PortalContext'

export default function StudentDashboard() {
  const { data, toast } = usePortal()
  const { student, link } = useViewedStudent()
  const mentor = mentorOf(data, student)
  const next = nextSession(data, student.id)
  const report = latestReport(data, student.id)
  const reportSession = report && getSession(data, report.sessionId)
  const assignments = openAssignments(data, student.id)

  return (
    <div className="space-y-6">
      <ViewingNotice />
      <PageHeader
        eyebrow="Research Fellowship"
        title={`Good morning, ${student.firstName}`}
        intro={student.project.title}
      />

      {student.stage === 'waiting' ? (
        <Card title="We’re finding your mentor">
          <p className="text-lg text-twilight">
            TFW is reviewing your project idea and choosing a mentor who fits. Your sessions and
            milestones will appear here once you’re matched.
          </p>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-2">
            <Card title="Next session">
              {next ? (
                <>
                  <p className="text-lg font-bold">Session {next.number}, {relativeDay(next.startsAt)}</p>
                  <p className="text-lg">{formatLongDate(next.startsAt)}</p>
                  <p className="mb-5 text-lg text-twilight">{formatTime(next.startsAt)}, {next.durationMinutes} minutes</p>
                  <Button onClick={() => toast('Demo only: your video session would open here.')}>
                    Join session
                  </Button>
                </>
              ) : student.stage !== 'complete' ? (
                <p className="text-lg text-twilight">
                  You’re matched! TFW will schedule your first session soon.
                </p>
              ) : (
                <p className="text-lg text-twilight">
                  All 10 sessions are done. Congratulations!
                  {student.nextProduct && ` Next up: ${student.nextProduct}.`}
                </p>
              )}
            </Card>
            {mentor && (
              <Card title="Your mentor">
                <div className="flex gap-4">
                  <Avatar person={mentor} />
                  <div>
                    <p className="text-lg font-bold">{mentorName(mentor)}</p>
                    <p className="font-semibold text-lagoon-dark">{mentor.field}</p>
                    <p className="mt-2 text-twilight">{mentor.bio}</p>
                    <p className="mt-2 text-twilight">Replies to messages within {SESSION_RULES.mentorReplyHours} hours</p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          <MilestoneTracker student={student} linkTo={(n) => link(`/student/sessions/${n}`)} />

          <div className="grid gap-6 xl:grid-cols-2">
            <Card title={next ? 'Due before your next session' : 'Assignments'}>
              {assignments.length === 0 ? (
                <p className="text-twilight">{student.stage === 'complete' ? 'All your assignments are in.' : 'Nothing due right now.'}</p>
              ) : (
                <ul className="divide-y divide-moss/20">
                  {assignments.map((a) => (
                    <li key={a.id} className="py-4 first:pt-0 last:pb-0">
                      <p className="font-bold">{a.title}</p>
                      {a.details && <p className="text-twilight">{a.details}</p>}
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        {isOverdue(a)
                          ? <Pill tone="warning">Overdue</Pill>
                          : <Pill tone={a.status === 'in-progress' ? 'attention' : 'quiet'}>
                              {a.status === 'in-progress' ? 'In progress' : 'Not started'}
                            </Pill>}
                        <span className="text-twilight">Due {formatDateTime(a.dueAt)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card title="Latest session report">
              {report && reportSession ? (
                <>
                  <p className="mb-2 font-semibold text-twilight">
                    Session {reportSession.number}, {formatDate(reportSession.startsAt)}
                  </p>
                  <p className="mb-5 line-clamp-4">{report.covered}</p>
                  <ButtonLink to={link(`/student/sessions/${reportSession.number}`)} variant="secondary">
                    Read the full report
                  </ButtonLink>
                </>
              ) : (
                <p className="text-twilight">Your first report will appear here after Session 1.</p>
              )}
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
