// Program facts and demo settings used across the prototype.

import type { CheckpointSession, PipelineStage, ProjectType, PassionFormat } from './types'

/**
 * The prototype pretends "now" is this moment, so the demo looks the same
 * every time it's shown: Monday, February 8, 2027, 9:00 AM Eastern.
 */
export const DEMO_NOW = '2027-02-08T09:00:00-05:00'

/** "This week" for dashboards: Monday Feb 8 through Sunday Feb 14, 2027. */
export const DEMO_WEEK_START = '2027-02-08T00:00:00-05:00'
export const DEMO_WEEK_END = '2027-02-15T00:00:00-05:00'

/** All dates and times are shown in Eastern Time. */
export const TIME_ZONE = 'America/New_York'

/** Who the Student, Parent and Mentor views show by default. */
export const FEATURED = {
  studentId: 's-ines',
  parentId: 'p-delgado-park',
  mentorId: 'm-solberg',
} as const

export const TOTAL_SESSIONS = 10
export const SESSION_LENGTH_MINUTES = 60

export const CHECKPOINTS: { session: CheckpointSession; label: string }[] = [
  { session: 3, label: 'Research question set' },
  { session: 6, label: 'Half draft' },
  { session: 8, label: 'Full draft' },
  { session: 10, label: 'Final submission' },
]

export const PRODUCTS = [
  { name: 'Pathfinder Lab', sessions: 3, optional: true, purpose: 'Find a topic' },
  { name: 'Research Fellowship', sessions: 10, optional: false, purpose: 'Do the project, 1:1 with a mentor' },
  { name: 'Launch Lab', sessions: 3, optional: true, purpose: 'Present or publish the work' },
] as const

export const SESSION_RULES = {
  mentorReplyHours: 48,
  noShowAfterMinutes: 10,
  assignmentDueHoursBefore: 24,
  /** Prototype assumption: reports are due within 24 hours of a session. */
  reportDueHoursAfter: 24,
}

export const MENTOR_GUARANTEE =
  "If a family is unhappy after the first session, TFW finds a new mentor or gives a full refund."

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  'original-research': 'Original research',
  'literature-review': 'Literature review',
  'passion-project': 'Passion project',
}

export const PASSION_FORMAT_LABELS: Record<PassionFormat, string> = {
  podcast: 'Podcast',
  portfolio: 'Portfolio',
  app: 'App',
  website: 'Website',
  documentary: 'Documentary',
  business: 'Business',
}

export const PIPELINE_STAGES: { id: PipelineStage; label: string }[] = [
  { id: 'applied', label: 'Applied' },
  { id: 'interviewed', label: 'Interviewed' },
  { id: 'background-check', label: 'Background check' },
  { id: 'training', label: 'Training' },
  { id: 'active', label: 'Active' },
]
