// Helper functions that answer questions about the data, e.g. "what's this
// student's next session?" or "what needs TFW's attention?". Screens use these
// instead of digging through the raw lists, so when a mentor submits a report
// during the demo, every screen updates the same way.

import { formatDate, easternMonthKey } from '../lib/format'
import {
  CHECKPOINTS,
  DEMO_NOW,
  DEMO_WEEK_END,
  DEMO_WEEK_START,
  SESSION_RULES,
} from './program'
import type {
  Assignment,
  CheckpointProgress,
  ID,
  Mentor,
  MentorApplicant,
  Parent,
  PortalData,
  Session,
  SessionReport,
  Student,
} from './types'

const ms = (iso: string) => Date.parse(iso)
const HOUR = 3600_000

// ── Lookups and names ──────────────────────────────────────────────────────

export const getStudent = (d: PortalData, id: ID): Student | undefined => d.students.find((s) => s.id === id)
export const getMentor = (d: PortalData, id: ID): Mentor | undefined => d.mentors.find((m) => m.id === id)
export const getParent = (d: PortalData, id: ID): Parent | undefined => d.parents.find((p) => p.id === id)
export const getSession = (d: PortalData, id: ID): Session | undefined => d.sessions.find((s) => s.id === id)

export const parentOf = (d: PortalData, studentId: ID) => d.parents.find((p) => p.studentId === studentId)
export const mentorOf = (d: PortalData, student: Student) =>
  student.mentorId ? getMentor(d, student.mentorId) : undefined

export const fullName = (p: { firstName: string; lastName: string }) => `${p.firstName} ${p.lastName}`

/** "Dr. Renata Solberg" */
export const mentorName = (m: Mentor | MentorApplicant) =>
  m.title ? `${m.title} ${fullName(m)}` : fullName(m)

export const initials = (p: { firstName: string; lastName: string }) => `${p.firstName[0]}${p.lastName[0]}`

export const checkpointLabel = (session: number) => CHECKPOINTS.find((c) => c.session === session)?.label

// ── Sessions ───────────────────────────────────────────────────────────────

export function sessionsFor(d: PortalData, studentId: ID): Session[] {
  return d.sessions.filter((s) => s.studentId === studentId).sort((a, b) => a.number - b.number)
}

export function completedSessions(d: PortalData, studentId: ID): Session[] {
  return sessionsFor(d, studentId).filter((s) => s.status === 'completed')
}

export function nextSession(d: PortalData, studentId: ID): Session | undefined {
  return sessionsFor(d, studentId).find((s) => s.status === 'upcoming')
}

export function attendanceSummary(d: PortalData, studentId: ID) {
  const done = completedSessions(d, studentId)
  return {
    attended: done.filter((s) => s.attendance === 'attended' || s.attendance === 'rescheduled').length,
    noShows: done.filter((s) => s.attendance === 'no-show').length,
    rescheduled: done.filter((s) => s.attendance === 'rescheduled').length,
    total: done.length,
  }
}

/** Upcoming sessions between Monday and Sunday of the demo week, soonest first. */
export function sessionsThisWeek(d: PortalData, mentorId?: ID): Session[] {
  return d.sessions
    .filter((s) => ms(s.startsAt) >= ms(DEMO_WEEK_START) && ms(s.startsAt) < ms(DEMO_WEEK_END))
    .filter((s) => !mentorId || s.mentorId === mentorId)
    .sort((a, b) => ms(a.startsAt) - ms(b.startsAt))
}

// ── Reports ────────────────────────────────────────────────────────────────

export function reportForSession(d: PortalData, sessionId: ID): SessionReport | undefined {
  return d.reports.find((r) => r.sessionId === sessionId)
}

/** Newest first. */
export function reportsFor(d: PortalData, studentId: ID): SessionReport[] {
  return d.reports
    .filter((r) => r.studentId === studentId)
    .sort((a, b) => ms(b.submittedAt) - ms(a.submittedAt))
}

export const latestReport = (d: PortalData, studentId: ID) => reportsFor(d, studentId)[0]

export function reportDueAt(session: Session): string {
  const end = ms(session.startsAt) + session.durationMinutes * 60_000
  return new Date(end + SESSION_RULES.reportDueHoursAfter * HOUR).toISOString()
}

/** Finished sessions this mentor still owes a report for, oldest first. */
export function reportsToSubmit(d: PortalData, mentorId: ID): Session[] {
  return d.sessions
    .filter((s) => s.mentorId === mentorId && s.status === 'completed' && !reportForSession(d, s.id))
    .sort((a, b) => ms(a.startsAt) - ms(b.startsAt))
}

// ── Assignments ────────────────────────────────────────────────────────────

export const isOverdue = (a: Assignment, now = DEMO_NOW) => a.status !== 'submitted' && ms(a.dueAt) < ms(now)

/** Not yet submitted, soonest due first. */
export function openAssignments(d: PortalData, studentId: ID): Assignment[] {
  return d.assignments
    .filter((a) => a.studentId === studentId && a.status !== 'submitted')
    .sort((a, b) => ms(a.dueAt) - ms(b.dueAt))
}

// ── Progress and status ────────────────────────────────────────────────────

export function nextCheckpoint(student: Student): CheckpointProgress | undefined {
  return student.checkpoints.find((c) => c.status !== 'complete')
}

export type StudentStatus = 'waiting' | 'new' | 'on-track' | 'checkpoint-due' | 'behind' | 'complete'

export const STUDENT_STATUS_LABELS: Record<StudentStatus, string> = {
  waiting: 'Waiting for a match',
  new: 'New',
  'on-track': 'On track',
  'checkpoint-due': 'Checkpoint due',
  behind: 'Behind',
  complete: 'Complete',
}

export function studentStatus(d: PortalData, student: Student): StudentStatus {
  if (student.stage === 'waiting') return 'waiting'
  if (student.stage === 'complete') return 'complete'
  if (completedSessions(d, student.id).length === 0) return 'new'

  const lastSession = completedSessions(d, student.id).at(-1)
  const rating = latestReport(d, student.id)?.progressRating
  const behind =
    student.checkpoints.some((c) => c.status === 'behind') ||
    (rating != null && rating <= 2) ||
    lastSession?.attendance === 'no-show' ||
    openAssignments(d, student.id).some((a) => isOverdue(a))
  if (behind) return 'behind'

  const upcoming = nextSession(d, student.id)
  const nextIsCheckpoint = upcoming && CHECKPOINTS.some((c) => c.session === upcoming.number)
  if (student.checkpoints.some((c) => c.status === 'due') || nextIsCheckpoint) return 'checkpoint-due'

  return 'on-track'
}

// ── Mentors ────────────────────────────────────────────────────────────────

/** Students assigned to this mentor (including a recently finished one still on their roster). */
export function studentsOf(d: PortalData, mentorId: ID): Student[] {
  return d.students.filter((s) => s.mentorId === mentorId)
}

export function mentorLoad(d: PortalData, mentorId: ID) {
  const mentor = getMentor(d, mentorId)
  return { current: studentsOf(d, mentorId).length, limit: mentor?.loadLimit ?? 0 }
}

/** Paid per completed session, including no-shows. month = "2027-02". */
export function earningsForMonth(d: PortalData, mentorId: ID, month: string) {
  const mentor = getMentor(d, mentorId)
  const sessions = d.sessions.filter(
    (s) => s.mentorId === mentorId && s.status === 'completed' && easternMonthKey(s.startsAt) === month,
  ).length
  return { sessions, amount: sessions * (mentor?.payPerSession ?? 0) }
}

// ── Admin flags ────────────────────────────────────────────────────────────

export type FlagKind = 'missed-session' | 'low-rating' | 'overdue-report' | 'behind-checkpoint'

export const FLAG_LABELS: Record<FlagKind, string> = {
  'missed-session': 'Missed session',
  'low-rating': 'Low progress rating',
  'overdue-report': 'Overdue report',
  'behind-checkpoint': 'Behind on checkpoint',
}

export interface Flag {
  id: string
  kind: FlagKind
  severity: 'high' | 'medium'
  studentId: ID
  mentorId: ID
  sessionId?: ID
  detail: string
  /** When the problem happened, for sorting. */
  date: string
}

const RECENT_DAYS = 14

/** Everything TFW staff should look at, most serious first. */
export function getFlags(d: PortalData, now = DEMO_NOW): Flag[] {
  const flags: Flag[] = []

  for (const student of d.students) {
    if (student.stage !== 'active' && student.stage !== 'matched') continue
    const mentor = mentorOf(d, student)
    if (!mentor) continue
    const name = student.firstName

    for (const s of completedSessions(d, student.id)) {
      const recent = ms(now) - ms(s.startsAt) < RECENT_DAYS * 24 * HOUR
      if (s.attendance === 'no-show' && recent) {
        flags.push({
          id: `flag-noshow-${s.id}`,
          kind: 'missed-session',
          severity: 'high',
          studentId: student.id,
          mentorId: mentor.id,
          sessionId: s.id,
          detail: `${name} didn't join Session ${s.number} on ${formatDate(s.startsAt)}.`,
          date: s.startsAt,
        })
      }
      if (!reportForSession(d, s.id) && ms(reportDueAt(s)) < ms(now)) {
        flags.push({
          id: `flag-report-${s.id}`,
          kind: 'overdue-report',
          severity: 'medium',
          studentId: student.id,
          mentorId: mentor.id,
          sessionId: s.id,
          detail: `${mentorName(mentor)} hasn't submitted the Session ${s.number} report (due ${formatDate(reportDueAt(s))}).`,
          date: reportDueAt(s),
        })
      }
    }

    const latest = latestReport(d, student.id)
    if (latest?.progressRating != null && latest.progressRating <= 2) {
      const s = getSession(d, latest.sessionId)
      flags.push({
        id: `flag-rating-${latest.id}`,
        kind: 'low-rating',
        severity: 'medium',
        studentId: student.id,
        mentorId: mentor.id,
        sessionId: latest.sessionId,
        detail: `${mentorName(mentor)} rated Session ${s?.number} progress ${latest.progressRating} out of 5.`,
        date: latest.submittedAt,
      })
    }

    for (const c of student.checkpoints.filter((c) => c.status === 'behind')) {
      const s = d.sessions.find((x) => x.studentId === student.id && x.number === c.session)
      flags.push({
        id: `flag-checkpoint-${student.id}-${c.session}`,
        kind: 'behind-checkpoint',
        severity: 'high',
        studentId: student.id,
        mentorId: mentor.id,
        sessionId: s?.id,
        detail: `${name} hasn't completed the Session ${c.session} checkpoint (${checkpointLabel(c.session)?.toLowerCase()}).`,
        date: s?.startsAt ?? now,
      })
    }
  }

  const rank = { high: 0, medium: 1 }
  return flags.sort((a, b) => rank[a.severity] - rank[b.severity] || ms(b.date) - ms(a.date))
}

export function adminSummary(d: PortalData) {
  return {
    activeFellows: d.students.filter((s) => s.stage === 'active' || s.stage === 'matched').length,
    waitingForMatch: d.students.filter((s) => s.stage === 'waiting').length,
    sessionsThisWeek: sessionsThisWeek(d).length,
    openFlags: getFlags(d).length,
  }
}

// ── Parent alerts ──────────────────────────────────────────────────────────

export interface FamilyAlert {
  kind: 'no-show' | 'missed-deadline'
  message: string
}

/** Things a parent should know about right away. */
export function familyAlerts(d: PortalData, studentId: ID, now = DEMO_NOW): FamilyAlert[] {
  const alerts: FamilyAlert[] = []
  const student = getStudent(d, studentId)
  if (!student) return alerts

  const missed = completedSessions(d, studentId).filter(
    (s) => s.attendance === 'no-show' && ms(now) - ms(s.startsAt) < RECENT_DAYS * 24 * HOUR,
  )
  for (const s of missed) {
    alerts.push({
      kind: 'no-show',
      message: `${student.firstName} missed Session ${s.number} on ${formatDate(s.startsAt)}.`,
    })
  }

  const late = openAssignments(d, studentId).filter((a) => isOverdue(a, now))
  if (late.length > 0) {
    alerts.push({
      kind: 'missed-deadline',
      message:
        late.length === 1
          ? `${student.firstName} has an overdue assignment: “${late[0].title}.”`
          : `${student.firstName} has ${late.length} overdue assignments.`,
    })
  }
  return alerts
}
