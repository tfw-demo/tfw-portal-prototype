import { Link } from 'react-router-dom'
import {
  CHECKPOINTS,
  checkpointLabel,
  completedSessions,
  sessionsFor,
  TOTAL_SESSIONS,
  type CheckpointProgress,
  type Student,
} from '../data'
import { usePortal } from '../PortalContext'
import { Card, Pill, type Tone } from './ui'

const CHECKPOINT_PILL: Record<CheckpointProgress['status'], { tone: Tone; label: string }> = {
  complete: { tone: 'good', label: 'Complete' },
  due: { tone: 'attention', label: 'Feedback needed' },
  behind: { tone: 'warning', label: 'Behind' },
  upcoming: { tone: 'quiet', label: 'Upcoming' },
}

function feedbackNote(c: CheckpointProgress): string | null {
  if (c.status !== 'due' && c.status !== 'behind') return null
  if (!c.studentFeedback && !c.mentorFeedback) return 'Student and mentor feedback needed'
  if (!c.studentFeedback) return 'Student feedback needed'
  if (!c.mentorFeedback) return 'Mentor feedback needed'
  return null
}

// Ten steps, with checkpoints at sessions 3, 6, 8 and 10.
export default function MilestoneTracker({ student, linkTo }: {
  student: Student
  linkTo: (session: number) => string
}) {
  const { data } = usePortal()
  const sessions = sessionsFor(data, student.id)
  const done = completedSessions(data, student.id).length
  const current = sessions.find((s) => s.status === 'upcoming')?.number

  return (
    <Card title="Milestones" aside={<span className="font-semibold text-twilight">{done} of {TOTAL_SESSIONS} sessions done</span>}>
      <ol className="grid grid-cols-10">
        {Array.from({ length: TOTAL_SESSIONS }, (_, i) => i + 1).map((n) => {
          const session = sessions.find((s) => s.number === n)
          const isDone = session?.status === 'completed'
          const isCurrent = n === current
          const isCheckpoint = CHECKPOINTS.some((c) => c.session === n)
          const missed = session?.attendance === 'no-show'
          const state = missed ? 'missed' : isDone ? 'completed' : isCurrent ? 'next' : 'upcoming'
          const color = {
            missed: 'bg-coral text-deep-teal',
            completed: 'bg-bayside text-deep-teal',
            next: 'bg-deep-teal text-white',
            upcoming: 'bg-white text-twilight ring-2 ring-inset ring-moss/50',
          }[state]
          const circle = (
            <span
              className={`relative z-10 flex size-7 items-center justify-center font-bold lg:size-11 lg:text-lg ${color} ${
                isCheckpoint ? 'rounded-lg' : 'rounded-full'
              }`}
            >
              {n}
            </span>
          )
          const label = `Session ${n}, ${state}${isCheckpoint ? `, checkpoint: ${checkpointLabel(n)}` : ''}`
          return (
            <li key={n} aria-current={isCurrent ? 'step' : undefined} className="relative flex flex-col items-center">
              {n > 1 && (
                <span
                  aria-hidden
                  className={`absolute top-3.5 right-1/2 h-1 w-full -translate-y-1/2 lg:top-5.5 ${
                    isDone ? 'bg-bayside' : 'bg-moss/30'
                  }`}
                />
              )}
              {session ? (
                <Link to={linkTo(n)} aria-label={label} title={label}>{circle}</Link>
              ) : (
                <span aria-label={label}>{circle}</span>
              )}
              {isCurrent && <span className="mt-1 text-base font-bold">Next</span>}
            </li>
          )
        })}
      </ol>

      <p className="mt-4 text-twilight">Square steps are checkpoints. You and your mentor each give quick feedback there to unlock the next stretch.</p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {student.checkpoints.map((c) => {
          const pill = CHECKPOINT_PILL[c.status]
          const note = feedbackNote(c)
          return (
            <li key={c.session} className="rounded-xl bg-paper p-4">
              <p className="text-twilight">Session {c.session}</p>
              <p className="mb-2 font-bold">{checkpointLabel(c.session)}</p>
              {c.status === 'upcoming' && c.session === current
                ? <Pill tone="attention">Up next</Pill>
                : <Pill tone={pill.tone}>{pill.label}</Pill>}
              {note && <p className="mt-2 text-twilight">{note}</p>}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
