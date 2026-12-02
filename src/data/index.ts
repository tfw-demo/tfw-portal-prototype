// All mock data for the prototype, gathered in one place.
// Nothing here is real: every person, project and number is invented.
// Screens should import from 'src/data' rather than the individual files.

import { applicants } from './applicants'
import { assignments } from './assignments'
import { matchSuggestions } from './matching'
import { mentors } from './mentors'
import { parents } from './parents'
import { reports } from './reports'
import { sessions } from './sessions'
import { students } from './students'
import type { PortalData } from './types'

export const initialData: PortalData = {
  students,
  mentors,
  parents,
  sessions,
  reports,
  assignments,
  applicants,
  matchSuggestions,
}

export * from './types'
export * from './program'
export * from './selectors'
