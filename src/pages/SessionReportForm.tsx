import { useState, type FormEvent, type ReactNode } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import { Button, Card, PageHeader } from '../components/ui'
import {
  DEMO_NOW,
  FEATURED,
  fullName,
  getSession,
  getStudent,
  nextSession,
  reportForSession,
  reportsToSubmit,
  SESSION_RULES,
  type Attendance,
  type ProgressRating,
  type Session,
} from '../data'
import { easternDateKey, formatDateTime } from '../lib/format'
import { buttonStyles } from '../lib/buttonStyles'
import { usePortal } from '../PortalContext'

const ATTENDANCE: { value: Attendance; label: string }[] = [
  { value: 'attended', label: 'Attended' },
  { value: 'no-show', label: `No-show (more than ${SESSION_RULES.noShowAfterMinutes} minutes late)` },
  { value: 'rescheduled', label: 'Rescheduled (held at a new time)' },
]
const RATINGS: ProgressRating[] = [1, 2, 3, 4, 5]

// Lets the presenter fill the form in one click during the demo.
const SAMPLE = {
  covered:
    'We compared the first and second rounds of samples. Counts were higher downstream of both drains, and we talked about how to tell a real pattern from chance. We also mapped out the half draft, section by section.',
  next: 'Half draft checkpoint at Session 6. We’ll review the introduction and methods together.',
  assignment: 'Write one paragraph explaining your chart',
  rating: 4 as ProgressRating,
}

const FIELD = 'mt-1 w-full rounded-xl border border-moss bg-white px-4 py-3 text-base'

// The report for one session. Once it's submitted, this page shows the success message.
export default function SessionReportForm() {
  const { sessionId } = useParams()
  const { data } = usePortal()
  const session = getSession(data, sessionId ?? '')
  const mine = session?.mentorId === FEATURED.mentorId && session.status === 'completed'

  if (!session || !mine) {
    const pending = reportsToSubmit(data, FEATURED.mentorId)[0]
    if (pending) return <Navigate to={`/mentor/report/${pending.id}`} replace />
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Session reports" title="All caught up" />
        <Card>
          <p className="mb-5 text-lg text-twilight">There are no reports to submit right now.</p>
          <ButtonLink to="/mentor">Back to my dashboard</ButtonLink>
        </Card>
      </div>
    )
  }
  if (reportForSession(data, session.id)) return <Submitted session={session} />
  return <ReportForm key={session.id} session={session} />
}

function Submitted({ session }: { session: Session }) {
  const { data } = usePortal()
  const student = getStudent(data, session.studentId)!
  const query = student.id === FEATURED.studentId ? '' : `?student=${student.id}`
  return (
    <div className="space-y-6">
      <PageHeader eyebrow={`${fullName(student)}, Session ${session.number}`} title="Report submitted" />
      <Card className="border-l-8 border-l-bayside">
        <p className="mb-5 text-lg">
          The report is now on {student.firstName}’s page and in the parent view.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/mentor">Back to my dashboard</ButtonLink>
          <ButtonLink to={`/parent${query}`} variant="secondary">See the parent view</ButtonLink>
          <ButtonLink to={`/student/sessions/${session.number}${query}`} variant="secondary">See the student view</ButtonLink>
        </div>
      </Card>
    </div>
  )
}

function Field({ label, htmlFor, hint, error, children }: {
  label: string
  htmlFor: string
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-lg font-bold">{label}</label>
      {hint && <p id={`${htmlFor}-hint`} className="text-twilight">{hint}</p>}
      {children}
      {error && <p className="mt-2 rounded-lg bg-coral/40 px-3 py-2 font-semibold">{error}</p>}
    </div>
  )
}

function ReportForm({ session }: { session: Session }) {
  const { data, submitReport } = usePortal()
  const student = getStudent(data, session.studentId)!
  const next = nextSession(data, student.id)

  // Assignments are due 24 hours before the next session, so that's the default.
  const latestDue = next && Date.parse(next.startsAt) - SESSION_RULES.assignmentDueHoursBefore * 3600_000
  const latestDueDate = latestDue ? easternDateKey(new Date(latestDue).toISOString()) : ''
  const today = easternDateKey(DEMO_NOW)

  const [attendance, setAttendance] = useState<Attendance>(session.attendance ?? 'attended')
  const [covered, setCovered] = useState('')
  const [nextUp, setNextUp] = useState('')
  const [assignment, setAssignment] = useState('')
  const [dueDate, setDueDate] = useState(latestDueDate)
  const [rating, setRating] = useState<ProgressRating | null>(null)
  const [privateNote, setPrivateNote] = useState('')
  const [tried, setTried] = useState(false)
  const noShow = attendance === 'no-show'

  const errors = {
    covered: covered.trim() ? undefined : noShow ? 'Add a short note about what happened.' : 'Add what you covered.',
    next: nextUp.trim() ? undefined : 'Add what’s next.',
    due:
      assignment.trim() && (dueDate < today || dueDate > latestDueDate)
        ? 'Choose a date from today up to 24 hours before the next session.'
        : undefined,
    rating: noShow || rating ? undefined : 'Choose a rating from 1 to 5.',
  }
  const hasErrors = Object.values(errors).some(Boolean)

  function dueAt(): string {
    const daysEarlier = (Date.parse(latestDueDate) - Date.parse(dueDate)) / 86_400_000
    return new Date(latestDue! - daysEarlier * 86_400_000).toISOString()
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setTried(true)
    if (hasErrors) return
    submitReport(session.id, {
      attendance,
      covered: covered.trim(),
      next: nextUp.trim(),
      ...(next && assignment.trim() ? { assignment: { title: assignment.trim(), dueAt: dueAt() } } : {}),
      progressRating: noShow ? null : rating,
      ...(privateNote.trim() ? { privateNote: privateNote.trim() } : {}),
    })
    window.scrollTo(0, 0)
  }

  function fillSample() {
    setAttendance('attended')
    setCovered(SAMPLE.covered)
    setNextUp(SAMPLE.next)
    setAssignment(SAMPLE.assignment)
    setDueDate(latestDueDate)
    setRating(SAMPLE.rating)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          eyebrow="Session report"
          title={`${fullName(student)}, Session ${session.number}`}
          intro={formatDateTime(session.startsAt)}
        />
        {student.id === FEATURED.studentId && (
          <Button variant="secondary" onClick={fillSample}>Fill in sample (demo)</Button>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate>
        <Card>
          <div className="max-w-3xl space-y-7">
            <fieldset>
              <legend className="text-lg font-bold">Attendance</legend>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                {ATTENDANCE.map((a) => (
                  <label key={a.value} className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="attendance"
                      className="size-5 accent-lagoon"
                      checked={attendance === a.value}
                      onChange={() => setAttendance(a.value)}
                    />
                    {a.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <Field
              label={noShow ? 'What happened' : 'What we covered'}
              htmlFor="covered"
              error={tried ? errors.covered : undefined}
            >
              <textarea id="covered" rows={4} className={FIELD} value={covered} onChange={(e) => setCovered(e.target.value)} />
            </Field>

            <Field label="What’s next" htmlFor="next" error={tried ? errors.next : undefined}>
              <textarea id="next" rows={2} className={FIELD} value={nextUp} onChange={(e) => setNextUp(e.target.value)} />
            </Field>

            {next && (
              <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
                <Field label="Assignment (optional)" htmlFor="assignment">
                  <input id="assignment" className={FIELD} value={assignment} onChange={(e) => setAssignment(e.target.value)} />
                </Field>
                <Field label="Due date" htmlFor="due" error={tried ? errors.due : undefined}>
                  <input
                    id="due"
                    type="date"
                    min={today}
                    max={latestDueDate}
                    className={FIELD}
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                  />
                </Field>
              </div>
            )}

            {!noShow && (
              <fieldset>
                <legend className="text-lg font-bold">Progress rating</legend>
                <p className="text-twilight">1 is struggling, 5 is excellent. Seen by TFW only.</p>
                <div className="mt-2 flex gap-3">
                  {RATINGS.map((r) => (
                    <label
                      key={r}
                      className={`flex size-12 cursor-pointer items-center justify-center rounded-full text-lg font-bold has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-lagoon ${
                        rating === r ? 'bg-deep-teal text-white' : 'border border-moss bg-white hover:border-lagoon'
                      }`}
                    >
                      <input
                        type="radio"
                        name="rating"
                        className="sr-only"
                        checked={rating === r}
                        onChange={() => setRating(r)}
                      />
                      {r}
                    </label>
                  ))}
                </div>
                {tried && errors.rating && (
                  <p className="mt-2 rounded-lg bg-coral/40 px-3 py-2 font-semibold">{errors.rating}</p>
                )}
              </fieldset>
            )}

            <Field
              label="Private note to TFW (optional)"
              htmlFor="note"
              hint="The student and parent won’t see this."
            >
              <textarea
                id="note"
                rows={2}
                aria-describedby="note-hint"
                className={FIELD}
                value={privateNote}
                onChange={(e) => setPrivateNote(e.target.value)}
              />
            </Field>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className={buttonStyles.primary}
              >
                Submit report
              </button>
              <ButtonLink to="/mentor" variant="secondary">Cancel</ButtonLink>
              {tried && hasErrors && <p role="alert" className="font-semibold">Please finish the highlighted fields.</p>}
            </div>
          </div>
        </Card>
      </form>
    </div>
  )
}
