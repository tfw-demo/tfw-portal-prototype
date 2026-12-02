// Suggested mentors for the student waiting for a match, ranked by fit.

import type { MatchSuggestion } from './types'

export const matchSuggestions: MatchSuggestion[] = [
  {
    studentId: 's-owen',
    mentorId: 'm-solberg',
    rank: 1,
    fit: 'Strong fit',
    why: 'Environmental scientist who guides students through hands-on field data. Free Sunday afternoons, which Owen listed. Her current Fellows are making strong progress.',
  },
  {
    studentId: 's-owen',
    mentorId: 'm-adeyemi',
    rank: 2,
    fit: 'Good fit',
    why: 'Studies how public programs reach different neighborhoods. Could help Owen frame the fairness question and work with city data. Free weekday evenings.',
  },
  {
    studentId: 's-owen',
    mentorId: 'm-lindqvist',
    rank: 3,
    fit: 'Possible fit',
    why: 'Can teach the mapping and data tools Owen will need for a tree-cover analysis, but has less background in environmental science.',
  },
]
