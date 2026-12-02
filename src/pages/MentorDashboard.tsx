import ButtonLink from '../components/ButtonLink'
import { Avatar, Button, Card, PageHeader, Pill, type Tone } from '../components/ui'
import {
  checkpointLabel,
  completedSessions,
  DEMO_NOW,
  earningsForMonth,
  FEATURED,
  fullName,
  getMentor,
  getStudent,
  mentorLoad,
  mentorName,
  nextCheckpoint,
  nextSession,
  reportDueAt,
  reportsToSubmit,
  sessionsThisWeek,
  STUDENT_STATUS_LABELS,
  studentsOf,
  studentStatus,
  TOTAL_SESSIONS,
  type StudentStatus,
} from '../data'
import { formatDate, formatDateTime, formatTime, relativeDay } from '../lib/format'
import { usePortal } from '../PortalContext'

const STATUS_TONE: Record<StudentStatus, Tone> = {
  waiting: 'quiet',
  new: 'quiet',
  'on-track': 'good',
  'checkpoint-due': 'attention',
  behind: 'warning',
  complete: 'good',
}

const dollars = (amount: number) => `$${amount.toLocaleString('en-US')}`
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

export default function MentorDashboard() {
  const { data, toast } = usePortal()
  const mentor = getMentor(data, FEATURED.mentorId)!
  const students = studentsOf(data, mentor.id)
  const load = mentorLoad(data, mentor.id)
  const week = sessionsThisWeek(data, mentor.id)
  const toSubmit = reportsToSubmit(data, mentor.id)
  const february = earningsForMonth(data, mentor.id, '2027-02')
  const january = earningsForMonth(data, mentor.id, '2027-01')
  const nameOf = (studentId: string) => fullName(getStudent(data, studentId)!)

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={mentor.field} title={`Good morning, ${mentorName(mentor)}`} />

      <Card
        title="Reports to submit"
        aside={<Pill tone={toSubmit.length ? 'attention' : 'good'}>{toSubmit.length ? `${toSubmit.length} to do` : 'All caught up'}</Pill>}
      >
        {toSubmit.length === 0 ? (
          <p className="text-lg text-twilight">You’ve submitted every session report. Thank you!</p>
        ) : (
          <ul className="divide-y divide-moss/20">
            {toSubmit.map((s) => {
              const due = reportDueAt(s)
              const late = Date.parse(due) < Date.parse(DEMO_NOW)
              return (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-lg font-bold">{nameOf(s.studentId)}, Session {s.number}</p>
                    <p className="text-twilight">
                      Held {formatDate(s.startsAt)}. {late ? 'Was due' : 'Due'} {relativeDay(due)} at {formatTime(due)}
                    </p>
                  </div>
                  <ButtonLink to={`/mentor/report/${s.id}`}>Write report</ButtonLink>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <Card title="My students" aside={<span className="font-semibold text-twilight">{load.current} of {load.limit} spots filled</span>}>
        <ul className="divide-y divide-moss/20">
          {students.map((s) => {
            const status = studentStatus(data, s)
            const next = nextSession(data, s.id)
            const checkpoint = nextCheckpoint(s)
            return (
              <li key={s.id} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <Avatar person={s} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-lg font-bold">{fullName(s)}</p>
                    <Pill tone={STATUS_TONE[status]}>{STUDENT_STATUS_LABELS[status]}</Pill>
                  </div>
                  <p>{s.project.title}, grade {s.grade}</p>
                  <p className="mt-1 text-twilight">
                    {completedSessions(data, s.id).length} of {TOTAL_SESSIONS} sessions done.
                    {next ? ` Next: ${formatDateTime(next.startsAt)}.` : ' First session not scheduled yet.'}
                  </p>
                  {checkpoint && (
                    <p className="text-twilight">
                      Next checkpoint: {checkpointLabel(checkpoint.session)} (Session {checkpoint.session})
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Sessions this week">
          {week.length === 0 ? (
            <p className="text-twilight">No sessions this week.</p>
          ) : (
            <ul className="divide-y divide-moss/20">
              {week.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-bold">{nameOf(s.studentId)}, Session {s.number}</p>
                    <p className="text-twilight">{formatDateTime(s.startsAt)}</p>
                  </div>
                  <Button variant="secondary" onClick={() => toast('Demo only: your video session would open here.')}>
                    Join session
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Earnings">
          <p className="text-twilight">Owed for February so far</p>
          <p className="text-3xl font-extrabold">{dollars(february.amount)}</p>
          <p className="text-twilight">{plural(february.sessions, 'session')} at {dollars(mentor.payPerSession)} each</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-moss/20 pt-4">
            <p>January: <strong>{dollars(january.amount)}</strong> for {plural(january.sessions, 'session')}</p>
            <Pill tone="good">Paid</Pill>
          </div>
        </Card>
      </div>
    </div>
  )
}
