// Eight Fellows at different stages. All fictional.
//
//  Stage                 Student            Mentor
//  Waiting for a match   Owen Takahashi     none yet
//  Just matched          Zara Mensah        Dr. Renata Solberg
//  Around session 3      Amara Nwosu        Dr. Beatriz Castellanos (no-show at session 4)
//  Around session 3      Jonah Whitfield    Arjun Lindqvist (behind on checkpoint 3)
//  Around session 6      Ines Delgado-Park  Dr. Renata Solberg (FEATURED, full history)
//  Around session 6      Theo Brandt        Tomas Adeyemi (low progress rating)
//  At session 9          Lucia Ferreira     Dr. Simone Hale
//  Finished              Kenji Albright     Felix Marchetti

import type { CheckpointProgress, CheckpointSession, CheckpointStatus, Student } from './types'

function cp(
  session: CheckpointSession,
  status: CheckpointStatus,
  studentFeedback = status === 'complete',
  mentorFeedback = status === 'complete',
): CheckpointProgress {
  return { session, status, studentFeedback, mentorFeedback }
}

const allUpcoming = (): CheckpointProgress[] => [
  cp(3, 'upcoming'),
  cp(6, 'upcoming'),
  cp(8, 'upcoming'),
  cp(10, 'upcoming'),
]

export const students: Student[] = [
  {
    id: 's-ines',
    firstName: 'Ines',
    lastName: 'Delgado-Park',
    grade: 11,
    parentId: 'p-delgado-park',
    mentorId: 'm-solberg',
    stage: 'active',
    season: 'school-year',
    interests: ['Marine biology', 'Ocean conservation', 'Lab science'],
    matchedOn: '2027-01-05',
    project: {
      title: 'Microplastics in tidal creek sediment',
      type: 'original-research',
      summary:
        'Collecting and counting microplastic particles in creek sediment above and below stormwater drains to see where pollution builds up.',
      researchQuestion:
        'Do microplastic counts in tidal creek sediment differ upstream and downstream of stormwater outfalls?',
    },
    checkpoints: [cp(3, 'complete'), cp(6, 'upcoming'), cp(8, 'upcoming'), cp(10, 'upcoming')],
  },
  {
    id: 's-zara',
    firstName: 'Zara',
    lastName: 'Mensah',
    grade: 9,
    parentId: 'p-mensah',
    mentorId: 'm-solberg',
    stage: 'matched',
    season: 'school-year',
    interests: ['Freshwater ecology', 'Chemistry', 'Hiking'],
    matchedOn: '2027-02-03',
    project: {
      title: 'Road salt and freshwater snails',
      type: 'original-research',
      summary:
        'Testing how winter road salt runoff changes the water in a local pond, and whether snail populations change with it.',
    },
    checkpoints: allUpcoming(),
  },
  {
    id: 's-theo',
    firstName: 'Theo',
    lastName: 'Brandt',
    grade: 12,
    parentId: 'p-brandt',
    mentorId: 'm-adeyemi',
    stage: 'active',
    season: 'school-year',
    interests: ['Economics', 'Public policy', 'Student government'],
    matchedOn: '2026-12-08',
    project: {
      title: 'Who eats when lunch is free?',
      type: 'original-research',
      summary:
        'Using public school data to study whether free school meals for every student changed how many students eat school lunch.',
      researchQuestion:
        "Did lunch participation rise more in schools that adopted free meals for all students than in similar schools that didn't?",
    },
    checkpoints: [cp(3, 'complete'), cp(6, 'due', false, true), cp(8, 'upcoming'), cp(10, 'upcoming')],
  },
  {
    id: 's-amara',
    firstName: 'Amara',
    lastName: 'Nwosu',
    grade: 10,
    parentId: 'p-nwosu',
    mentorId: 'm-castellanos',
    stage: 'active',
    season: 'school-year',
    interests: ['History', 'Storytelling', 'Audio production'],
    matchedOn: '2027-01-08',
    project: {
      title: 'Ports of Arrival: a podcast on our town’s immigration history',
      type: 'passion-project',
      format: 'podcast',
      summary:
        'A three-episode podcast built from interviews with three generations of immigrant families in her hometown.',
      researchQuestion:
        'How have the reasons people came to our town, and the welcome they found, changed over 60 years?',
    },
    checkpoints: [cp(3, 'complete'), cp(6, 'upcoming'), cp(8, 'upcoming'), cp(10, 'upcoming')],
  },
  {
    id: 's-jonah',
    firstName: 'Jonah',
    lastName: 'Whitfield',
    grade: 9,
    parentId: 'p-whitfield',
    mentorId: 'm-lindqvist',
    stage: 'active',
    season: 'school-year',
    interests: ['Coding', 'Animals', 'Design'],
    matchedOn: '2027-01-12',
    project: {
      title: 'Second Leash: a pet adoption app',
      type: 'passion-project',
      format: 'app',
      summary:
        'A mobile app that helps local animal shelters show adoptable pets and helps families find a good match.',
    },
    checkpoints: [cp(3, 'behind', false, true), cp(6, 'upcoming'), cp(8, 'upcoming'), cp(10, 'upcoming')],
  },
  {
    id: 's-lucia',
    firstName: 'Lucia',
    lastName: 'Ferreira',
    grade: 11,
    parentId: 'p-ferreira',
    mentorId: 'm-hale',
    stage: 'active',
    season: 'school-year',
    interests: ['Psychology', 'Neuroscience', 'Health'],
    matchedOn: '2026-11-24',
    project: {
      title: 'Teen sleep and memory: a literature review',
      type: 'literature-review',
      summary:
        'A review of the research on how sleep timing affects memory in teenagers, and what it means for school start times.',
      researchQuestion:
        "What does research say about how later school start times affect teenagers' sleep and memory?",
    },
    checkpoints: [cp(3, 'complete'), cp(6, 'complete'), cp(8, 'due', true, false), cp(10, 'upcoming')],
  },
  {
    id: 's-kenji',
    firstName: 'Kenji',
    lastName: 'Albright',
    grade: 12,
    parentId: 'p-albright',
    mentorId: 'm-marchetti',
    stage: 'complete',
    season: 'school-year',
    interests: ['Filmmaking', 'Urban gardening', 'Photography'],
    matchedOn: '2026-11-02',
    nextProduct: 'Launch Lab',
    project: {
      title: 'Common Ground: a short documentary',
      type: 'passion-project',
      format: 'documentary',
      summary:
        'A 10-minute documentary about a neighborhood community garden and the people who keep it growing.',
      researchQuestion: "What does one shared garden give a neighborhood that a park doesn't?",
    },
    checkpoints: [cp(3, 'complete'), cp(6, 'complete'), cp(8, 'complete'), cp(10, 'complete')],
  },
  {
    id: 's-owen',
    firstName: 'Owen',
    lastName: 'Takahashi',
    grade: 10,
    parentId: 'p-takahashi',
    mentorId: null,
    stage: 'waiting',
    season: 'school-year',
    interests: ['Urban ecology', 'Maps and data', 'Environmental justice'],
    project: {
      title: 'Who gets the shade?',
      type: 'original-research',
      summary:
        "Mapping where the city has planted street trees over the last ten years and comparing it to which neighborhoods get the hottest in summer.",
    },
    application: {
      submittedOn: '2027-02-04',
      preferredType: 'original-research',
      availability: ['Weekday evenings', 'Sunday afternoons'],
      inTheirWords:
        "Last summer our street was way hotter than my friend's across town, and his has big trees everywhere. I want to find out if that's an accident or a pattern.",
    },
    checkpoints: allUpcoming(),
  },
]
