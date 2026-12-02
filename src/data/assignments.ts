// Assignments students are working on. Due 24 hours before the next session.
// Jonah's two assignments are past due, so his parent view shows a missed-deadline alert.

import { dueBeforeSession, sessionId } from './sessions'
import type { Assignment } from './types'

export const assignments: Assignment[] = [
  // Ines (featured)
  {
    id: 'as-ines-1',
    studentId: 's-ines',
    title: 'Finalize your sampling plan',
    dueAt: dueBeforeSession('s-ines', 3),
    status: 'submitted',
    assignedInSessionId: sessionId('s-ines', 2),
  },
  {
    id: 'as-ines-2',
    studentId: 's-ines',
    title: 'Enter second-round sediment counts in the shared spreadsheet',
    dueAt: dueBeforeSession('s-ines', 5),
    status: 'submitted',
    assignedInSessionId: sessionId('s-ines', 4),
  },
  {
    id: 'as-ines-3',
    studentId: 's-ines',
    title: 'Half draft: introduction and methods',
    details: 'About 4 to 5 pages. This is your Session 6 checkpoint.',
    dueAt: dueBeforeSession('s-ines', 6),
    status: 'in-progress',
    assignedInSessionId: sessionId('s-ines', 3),
  },
  {
    id: 'as-ines-4',
    studentId: 's-ines',
    title: 'Make a chart comparing upstream and downstream counts',
    details: 'A simple bar chart is fine. Bring questions about anything that looks surprising.',
    dueAt: dueBeforeSession('s-ines', 6),
    status: 'not-started',
    assignedInSessionId: sessionId('s-ines', 4),
  },

  // Zara (first session this week)
  {
    id: 'as-zara-1',
    studentId: 's-zara',
    title: 'Fill out your getting-started questionnaire',
    details: 'Helps your mentor plan your first session.',
    dueAt: dueBeforeSession('s-zara', 1),
    status: 'in-progress',
  },
  {
    id: 'as-zara-2',
    studentId: 's-zara',
    title: 'Find one news story or study about road salt in waterways',
    dueAt: dueBeforeSession('s-zara', 1),
    status: 'not-started',
  },

  // Theo
  {
    id: 'as-theo-1',
    studentId: 's-theo',
    title: 'Complete the introduction and make a first chart',
    dueAt: dueBeforeSession('s-theo', 7),
    status: 'in-progress',
    assignedInSessionId: sessionId('s-theo', 6),
  },

  // Amara
  {
    id: 'as-amara-1',
    studentId: 's-amara',
    title: 'Send consent forms to your interviewees',
    dueAt: dueBeforeSession('s-amara', 4),
    status: 'submitted',
    assignedInSessionId: sessionId('s-amara', 3),
  },
  {
    id: 'as-amara-2',
    studentId: 's-amara',
    title: 'Confirm your first two interview dates',
    dueAt: dueBeforeSession('s-amara', 5),
    status: 'not-started',
    assignedInSessionId: sessionId('s-amara', 4),
  },

  // Jonah (both past due)
  {
    id: 'as-jonah-1',
    studentId: 's-jonah',
    title: 'Choose your app’s direction and write a one-sentence problem statement',
    dueAt: dueBeforeSession('s-jonah', 4),
    status: 'not-started',
    assignedInSessionId: sessionId('s-jonah', 3),
  },
  {
    id: 'as-jonah-2',
    studentId: 's-jonah',
    title: 'Submit your Session 3 checkpoint feedback',
    dueAt: dueBeforeSession('s-jonah', 4),
    status: 'not-started',
    assignedInSessionId: sessionId('s-jonah', 3),
  },

  // Lucia
  {
    id: 'as-lucia-1',
    studentId: 's-lucia',
    title: 'Complete your full draft',
    dueAt: dueBeforeSession('s-lucia', 8),
    status: 'submitted',
    assignedInSessionId: sessionId('s-lucia', 7),
  },
  {
    id: 'as-lucia-2',
    studentId: 's-lucia',
    title: 'Prepare a 5-minute summary of your findings',
    dueAt: dueBeforeSession('s-lucia', 9),
    status: 'in-progress',
  },

  // Kenji
  {
    id: 'as-kenji-1',
    studentId: 's-kenji',
    title: 'Export the final film and finish your director’s statement',
    dueAt: dueBeforeSession('s-kenji', 10),
    status: 'submitted',
    assignedInSessionId: sessionId('s-kenji', 9),
  },
]
