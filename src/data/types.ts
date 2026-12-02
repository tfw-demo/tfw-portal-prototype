// The shapes of all mock data in the prototype.
// Every person, project and date here is fictional.

export type ID = string

export type ProjectType = 'original-research' | 'literature-review' | 'passion-project'
export type PassionFormat = 'podcast' | 'portfolio' | 'app' | 'website' | 'documentary' | 'business'

/** waiting = applied, no mentor yet. matched = mentor assigned, no sessions yet. */
export type StudentStage = 'waiting' | 'matched' | 'active' | 'complete'

export type CheckpointSession = 3 | 6 | 8 | 10
export type CheckpointStatus = 'complete' | 'due' | 'behind' | 'upcoming'

export interface CheckpointProgress {
  session: CheckpointSession
  status: CheckpointStatus
  /** Student and mentor each give quick feedback to unlock the next stretch. */
  studentFeedback: boolean
  mentorFeedback: boolean
}

export interface Project {
  title: string
  type: ProjectType
  /** Only for passion projects. */
  format?: PassionFormat
  summary: string
  /** Set at the Session 3 checkpoint. */
  researchQuestion?: string
}

export interface Application {
  submittedOn: string
  preferredType: ProjectType
  availability: string[]
  inTheirWords: string
}

export interface Student {
  id: ID
  firstName: string
  lastName: string
  grade: 9 | 10 | 11 | 12
  parentId: ID
  mentorId: ID | null
  stage: StudentStage
  season: 'school-year' | 'summer'
  interests: string[]
  project: Project
  checkpoints: CheckpointProgress[]
  matchedOn?: string
  application?: Application
  /** Optional next program after the Fellowship. */
  nextProduct?: 'Launch Lab'
}

export type DegreeLevel = 'PhD' | 'PhD candidate' | "Master's" | 'MFA'

export interface Mentor {
  id: ID
  title?: 'Dr.'
  firstName: string
  lastName: string
  field: string
  degree: string
  degreeLevel: DegreeLevel
  position: string
  bio: string
  expertise: string[]
  availability: string[]
  /** Most students they'll take at once (max 5). */
  loadLimit: number
  payPerSession: number
  mentoringSince: string
  source: string
}

export interface Parent {
  id: ID
  firstName: string
  lastName: string
  relationship: 'Mother' | 'Father' | 'Grandmother' | 'Guardian'
  studentId: ID
}

/** attended / no-show / rescheduled (held at a new time). */
export type Attendance = 'attended' | 'no-show' | 'rescheduled'

export interface Session {
  id: ID
  studentId: ID
  mentorId: ID
  /** 1 to 10 in the Research Fellowship. */
  number: number
  startsAt: string
  durationMinutes: number
  status: 'completed' | 'upcoming'
  attendance?: Attendance
  rescheduledFrom?: string
}

export type FileKind = 'doc' | 'pdf' | 'sheet' | 'slides' | 'image' | 'audio' | 'video'

export interface SharedFile {
  name: string
  kind: FileKind
}

export type ProgressRating = 1 | 2 | 3 | 4 | 5

export interface SessionReport {
  id: ID
  sessionId: ID
  studentId: ID
  mentorId: ID
  submittedAt: string
  covered: string
  next: string
  assignment?: { title: string; dueAt: string }
  /** Null when the student didn't attend. */
  progressRating: ProgressRating | null
  /** Seen by TFW staff only, never by the student or parent. */
  privateNote?: string
  files: SharedFile[]
}

export interface Assignment {
  id: ID
  studentId: ID
  title: string
  details?: string
  dueAt: string
  status: 'not-started' | 'in-progress' | 'submitted'
  assignedInSessionId?: ID
}

export type PipelineStage = 'applied' | 'interviewed' | 'background-check' | 'training' | 'active'

export interface MentorApplicant {
  id: ID
  title?: 'Dr.'
  firstName: string
  lastName: string
  field: string
  degree: string
  degreeLevel: DegreeLevel
  source: string
  stage: PipelineStage
  appliedOn: string
  note: string
}

export interface MatchSuggestion {
  studentId: ID
  mentorId: ID
  rank: number
  fit: 'Strong fit' | 'Good fit' | 'Possible fit'
  why: string
}

/** Everything the prototype knows. The app keeps one copy of this in memory. */
export interface PortalData {
  students: Student[]
  mentors: Mentor[]
  parents: Parent[]
  sessions: Session[]
  reports: SessionReport[]
  assignments: Assignment[]
  applicants: MentorApplicant[]
  matchSuggestions: MatchSuggestion[]
}
