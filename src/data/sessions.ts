// Every Research Fellowship session, past and upcoming. Times are Eastern.
// The demo's "today" is Monday, Feb 8, 2027 (see program.ts).

import { SESSION_LENGTH_MINUTES } from './program'
import type { ID, Session } from './types'

/** Eastern offset: standard time until Daylight Saving starts on Mar 14, 2027. */
function at(date: string, time: string): string {
  const offset = date >= '2027-03-14' ? '-04:00' : '-05:00'
  return `${date}T${time}:00${offset}`
}

export function sessionId(studentId: ID, number: number): ID {
  return `${studentId}-s${number}`
}

interface Schedule {
  studentId: ID
  mentorId: ID
  /** Usual start time, 24-hour, Eastern. */
  time: string
  /** Ten dates, one per session. */
  dates: string[]
  /** How many sessions have already happened. */
  completed: number
  overrides?: Record<number, Partial<Session>>
}

function series({ studentId, mentorId, time, dates, completed, overrides = {} }: Schedule): Session[] {
  return dates.map((date, i) => {
    const number = i + 1
    const done = number <= completed
    return {
      id: sessionId(studentId, number),
      studentId,
      mentorId,
      number,
      startsAt: at(date, time),
      durationMinutes: SESSION_LENGTH_MINUTES,
      status: done ? 'completed' : 'upcoming',
      ...(done ? { attendance: 'attended' as const } : {}),
      ...overrides[number],
    }
  })
}

export const sessions: Session[] = [
  // Ines (featured): Sundays 4 PM. Session 2 moved to a Tuesday for a swim meet.
  // Session 5 happened yesterday; its report is still to be submitted (the demo does this).
  ...series({
    studentId: 's-ines',
    mentorId: 'm-solberg',
    time: '16:00',
    dates: ['2027-01-10', '2027-01-19', '2027-01-24', '2027-01-31', '2027-02-07',
      '2027-02-14', '2027-02-21', '2027-02-28', '2027-03-07', '2027-03-14'],
    completed: 5,
    overrides: {
      2: {
        startsAt: at('2027-01-19', '18:30'),
        rescheduledFrom: at('2027-01-17', '16:00'),
        attendance: 'rescheduled',
      },
    },
  }),

  // Zara: just matched, first session Wednesday at 5 PM.
  ...series({
    studentId: 's-zara',
    mentorId: 'm-solberg',
    time: '17:00',
    dates: ['2027-02-10', '2027-02-17', '2027-02-24', '2027-03-03', '2027-03-10',
      '2027-03-17', '2027-03-24', '2027-03-31', '2027-04-07', '2027-04-14'],
    completed: 0,
  }),

  // Theo: Tuesdays 7 PM, with a winter break. Session 6 got a low progress rating.
  ...series({
    studentId: 's-theo',
    mentorId: 'm-adeyemi',
    time: '19:00',
    dates: ['2026-12-15', '2027-01-05', '2027-01-12', '2027-01-19', '2027-01-26',
      '2027-02-02', '2027-02-09', '2027-02-16', '2027-02-23', '2027-03-02'],
    completed: 6,
  }),

  // Amara: Thursdays 4:30 PM. No-show at session 4.
  ...series({
    studentId: 's-amara',
    mentorId: 'm-castellanos',
    time: '16:30',
    dates: ['2027-01-14', '2027-01-21', '2027-01-28', '2027-02-04', '2027-02-11',
      '2027-02-18', '2027-02-25', '2027-03-04', '2027-03-11', '2027-03-18'],
    completed: 4,
    overrides: { 4: { attendance: 'no-show' } },
  }),

  // Jonah: Mondays 6 PM. Session 4 is tonight.
  ...series({
    studentId: 's-jonah',
    mentorId: 'm-lindqvist',
    time: '18:00',
    dates: ['2027-01-18', '2027-01-25', '2027-02-01', '2027-02-08', '2027-02-15',
      '2027-02-22', '2027-03-01', '2027-03-08', '2027-03-15', '2027-03-22'],
    completed: 3,
  }),

  // Lucia: Thursdays 7 PM, with a winter break. Session 8 report is overdue.
  ...series({
    studentId: 's-lucia',
    mentorId: 'm-hale',
    time: '19:00',
    dates: ['2026-12-03', '2026-12-10', '2026-12-17', '2027-01-07', '2027-01-14',
      '2027-01-21', '2027-01-28', '2027-02-04', '2027-02-11', '2027-02-18'],
    completed: 8,
  }),

  // Kenji: Wednesdays 6 PM. Finished all ten sessions.
  ...series({
    studentId: 's-kenji',
    mentorId: 'm-marchetti',
    time: '18:00',
    dates: ['2026-11-11', '2026-11-18', '2026-12-02', '2026-12-09', '2026-12-16',
      '2027-01-06', '2027-01-13', '2027-01-20', '2027-01-27', '2027-02-03'],
    completed: 10,
  }),
]

const byId = new Map(sessions.map((s) => [s.id, s]))

/** Assignments are due 24 hours before the next session starts. */
export function dueBeforeSession(studentId: ID, number: number): string {
  const s = byId.get(sessionId(studentId, number))
  if (!s) throw new Error(`No session ${number} for ${studentId}`)
  return new Date(Date.parse(s.startsAt) - 24 * 3600_000).toISOString()
}

export function hoursAfterSession(studentId: ID, number: number, hours: number): string {
  const s = byId.get(sessionId(studentId, number))
  if (!s) throw new Error(`No session ${number} for ${studentId}`)
  return new Date(Date.parse(s.startsAt) + hours * 3600_000).toISOString()
}
