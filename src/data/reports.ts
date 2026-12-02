// Mentor session reports. These go to the student and parent after every session.
// privateNote is seen by TFW staff only.
//
// Deliberately missing (so the demo has something to do):
//  - Ines, session 5: due today. The mentor submits it during the demo.
//  - Lucia, session 8: overdue, so it shows up as a flag for TFW Admin.

import { dueBeforeSession, hoursAfterSession, sessionId } from './sessions'
import { TOTAL_SESSIONS } from './program'
import type { FileKind, ID, ProgressRating, SessionReport, SharedFile } from './types'

const file = (name: string, kind: FileKind): SharedFile => ({ name, kind })

interface ReportInput {
  n: number
  covered: string
  next: string
  assignment?: string
  rating: ProgressRating | null
  privateNote?: string
  files?: SharedFile[]
}

function reportsFor(studentId: ID, mentorId: ID, inputs: ReportInput[]): SessionReport[] {
  return inputs.map(({ n, covered, next, assignment, rating, privateNote, files = [] }) => ({
    id: `r-${studentId}-${n}`,
    sessionId: sessionId(studentId, n),
    studentId,
    mentorId,
    // Mentors usually file their report a few hours after the session.
    submittedAt: hoursAfterSession(studentId, n, 3),
    covered,
    next,
    ...(assignment && n < TOTAL_SESSIONS
      ? { assignment: { title: assignment, dueAt: dueBeforeSession(studentId, n + 1) } }
      : {}),
    progressRating: rating,
    ...(privateNote ? { privateNote } : {}),
    files,
  }))
}

export const reports: SessionReport[] = [
  // ── Ines Delgado-Park · Dr. Renata Solberg · microplastics ──────────────
  ...reportsFor('s-ines', 'm-solberg', [
    {
      n: 1,
      covered:
        'We got to know each other and talked about the beach cleanup that sparked Ines’s interest in plastic pollution. I walked her through what an original research project looks like from question to final paper, and we brainstormed three possible angles.',
      next: 'Narrow the three angles down to one we can actually test with samples she can collect near home.',
      assignment: 'Read the two starter articles and write one paragraph about each',
      rating: 4,
      files: [file('Research Fellowship roadmap.pdf', 'pdf'), file('Starter reading list.doc', 'doc')],
    },
    {
      n: 2,
      covered:
        'We moved this session to Tuesday for Ines’s swim meet. We discussed her reading notes and compared sampling water versus sampling sediment. Sediment is easier to collect safely, so we drafted three candidate questions about creek sediment.',
      next: 'Pick one question and plan where and how often to sample.',
      assignment: 'Choose your question and write a one-page sampling plan',
      rating: 4,
      files: [file('Candidate questions.doc', 'doc')],
    },
    {
      n: 3,
      covered:
        'Checkpoint reached: research question set. Ines will compare microplastic counts upstream and downstream of two stormwater drains. We wrote a hypothesis together and both completed the checkpoint feedback.',
      next: 'First round of sample collection, with a parent along, and setting up a lab notebook.',
      assignment: 'Collect first-round samples at three sites and start your lab notebook',
      rating: 5,
      files: [file('Research question and hypothesis.doc', 'doc'), file('Sampling plan v2.pdf', 'pdf')],
    },
    {
      n: 4,
      covered:
        'We reviewed photos of her first samples. Ines separated particles with a salt-water method at home and counted them with a clip-on phone microscope. We built a data sheet so every count is recorded the same way.',
      next: 'Second round of samples after the next rain, then start writing the methods section.',
      assignment: 'Collect second-round samples and enter all counts in the shared spreadsheet',
      rating: 4,
      files: [file('Sediment counts.xlsx', 'sheet'), file('Filter photos, round 1.jpg', 'image')],
    },
  ]),

  // ── Theo Brandt · Tomas Adeyemi · school lunch economics ────────────────
  ...reportsFor('s-theo', 'm-adeyemi', [
    {
      n: 1,
      covered:
        'Theo’s interest comes from his student council work on cafeteria waste. We talked about free school meal policies and what kinds of school data are public.',
      next: 'Find out what lunch data the state actually publishes.',
      assignment: 'Find two public data sources on school lunch participation',
      rating: 4,
      files: [file('Starter reading: school meal policy.pdf', 'pdf')],
    },
    {
      n: 2,
      covered:
        'Theo found a state data set with school-level lunch numbers for five years. We discussed before-and-after comparisons and why a comparison group matters.',
      next: 'Turn the data into a research question.',
      assignment: 'Draft three possible research questions',
      rating: 4,
    },
    {
      n: 3,
      covered:
        'Checkpoint reached: research question set. Theo will compare schools that adopted free meals for all students with similar schools that did not.',
      next: 'Download the data and start cleaning it.',
      assignment: 'Download the data and clean the first two school years',
      rating: 4,
      files: [file('Research question.doc', 'doc')],
    },
    {
      n: 4,
      covered:
        'We cleaned data together: matching school IDs across years and deciding what to do with missing values.',
      next: 'Finish cleaning and start thinking about why schools might differ.',
      assignment: 'Finish cleaning all five years and write a half page on why schools might differ',
      rating: 3,
      files: [file('Lunch participation data (cleaned).xlsx', 'sheet')],
    },
    {
      n: 5,
      covered:
        'Theo had cleaned two of the five years. I showed him a faster method using lookup formulas, and we outlined the half draft.',
      next: 'Half draft checkpoint next session.',
      assignment: 'Finish the data cleaning and write the introduction for your half draft',
      rating: 3,
    },
    {
      n: 6,
      covered:
        'Half draft checkpoint. Theo brought an outline and one paragraph, and the data is still not finished. We talked openly about his workload and made a two-week catch-up plan.',
      next: 'Use part of session 7 as a working session to finish the data together.',
      assignment: 'Complete the introduction and make a first chart',
      rating: 2,
      privateNote:
        'Theo has a heavy exam load right now. It isn’t a motivation problem. A quick check-in from TFW with the family about pacing would help.',
      files: [file('Half draft (outline).doc', 'doc'), file('Catch-up plan.pdf', 'pdf')],
    },
  ]),

  // ── Amara Nwosu · Dr. Beatriz Castellanos · immigration history podcast ─
  ...reportsFor('s-amara', 'm-castellanos', [
    {
      n: 1,
      covered:
        'Amara’s idea grew out of her grandmother’s stories. We covered how oral history works ethically: consent, recording releases and respecting what people choose not to share.',
      next: 'Decide who to interview.',
      assignment: 'List five people you might interview, with one question for each',
      rating: 4,
      files: [file('Oral history consent form.pdf', 'pdf')],
    },
    {
      n: 2,
      covered:
        'We narrowed the list to three interviewees from three generations, drafted an interview guide, and covered recording basics with a phone.',
      next: 'Practice interview and listen-back.',
      assignment: 'Record a 10-minute practice interview with a family member',
      rating: 4,
      files: [file('Interview guide v1.doc', 'doc')],
    },
    {
      n: 3,
      covered:
        'Checkpoint reached: guiding question set. We listened to Amara’s practice interview together and planned a three-episode arc for the podcast.',
      next: 'Schedule the first real interviews.',
      assignment: 'Schedule your first two interviews and send out consent forms',
      rating: 4,
      files: [file('Practice interview.mp3', 'audio'), file('Episode plan.doc', 'doc')],
    },
    {
      n: 4,
      covered:
        'Amara did not join today’s session. I waited the full time, messaged her after 5 minutes, and emailed her parent.',
      next: 'We’ll pick up where we left off at session 5. Please confirm the interview dates before then.',
      assignment: 'Confirm your first two interview dates',
      rating: null,
      privateNote:
        'First missed session. Amara has been very engaged so far, so this seems out of character. Could TFW check in with the family?',
    },
  ]),

  // ── Jonah Whitfield · Arjun Lindqvist · pet adoption app ────────────────
  ...reportsFor('s-jonah', 'm-lindqvist', [
    {
      n: 1,
      covered:
        'Jonah volunteers at an animal shelter and wants to build an app for it. We talked about the difference between an app idea and a project with a clear problem to solve, and looked at how shelters list pets now.',
      next: 'Talk to someone at the shelter about what they actually need.',
      assignment: 'Interview one shelter volunteer about how they list pets',
      rating: 4,
    },
    {
      n: 2,
      covered:
        'The shelter was closed this week, so the interview hasn’t happened yet. We sketched app screens on paper and talked about who the app is really for: families or shelter staff.',
      next: 'Get the interview done and write a problem statement.',
      assignment: 'Do the volunteer interview and write a one-sentence problem statement',
      rating: 3,
      files: [file('Screen sketches.jpg', 'image')],
    },
    {
      n: 3,
      covered:
        'Checkpoint session. Jonah is still deciding between two directions: a matching quiz for families or a listing tool for shelters. We couldn’t lock in the problem statement, so the checkpoint isn’t complete yet. We made a decision checklist together.',
      next: 'Jonah decides on a direction before session 4. I’ll review his problem statement by message.',
      assignment: 'Choose your app’s direction and submit your checkpoint feedback',
      rating: 3,
      privateNote: 'Jonah is enthusiastic but spread thin. A friendly nudge from TFW about the checkpoint would help.',
      files: [file('Direction decision checklist.pdf', 'pdf')],
    },
  ]),

  // ── Lucia Ferreira · Dr. Simone Hale · teen sleep literature review ─────
  ...reportsFor('s-lucia', 'm-hale', [
    {
      n: 1,
      covered:
        'We covered what a literature review is and how to search for scholarly articles. Lucia’s question started with her own early school start.',
      next: 'Start gathering sources.',
      assignment: 'Find five studies on teen sleep and memory and note each citation',
      rating: 4,
      files: [file('How to read a research paper.pdf', 'pdf')],
    },
    {
      n: 2,
      covered:
        'We reviewed the six sources Lucia found, talked about how to tell if a study is peer-reviewed, and started a source matrix.',
      next: 'Grow the matrix and look for patterns.',
      assignment: 'Add six more sources to your matrix',
      rating: 5,
      files: [file('Source matrix.xlsx', 'sheet')],
    },
    {
      n: 3,
      covered:
        'Checkpoint reached: research question set. Lucia will review what research says about later school start times, sleep and memory.',
      next: 'Sort sources into themes over winter break.',
      assignment: 'Group your sources into three or four themes',
      rating: 5,
    },
    {
      n: 4,
      covered:
        'We settled on three themes: the biology of teen sleep timing, how sleep strengthens memory, and real school start time studies. Lucia drafted an outline.',
      next: 'Turn the outline into a detailed plan for each section.',
      assignment: 'Write a detailed outline',
      rating: 4,
      files: [file('Outline v1.doc', 'doc')],
    },
    {
      n: 5,
      covered: 'Feedback on the outline, plus how to paraphrase and summarize without losing accuracy, and how to cite properly.',
      next: 'Start writing.',
      assignment: 'Write the first two sections',
      rating: 4,
    },
    {
      n: 6,
      covered:
        'Checkpoint reached: half draft. Section 2 is a strong synthesis rather than a list of studies. We talked about tightening section 1.',
      next: 'Draft the remaining sections.',
      assignment: 'Draft sections 3 and 4',
      rating: 5,
      files: [file('Half draft.doc', 'doc')],
    },
    {
      n: 7,
      covered:
        'We worked through section 3 and talked about the limits of the research, such as studies that rely on teens reporting their own sleep.',
      next: 'Full draft checkpoint next session.',
      assignment: 'Complete your full draft',
      rating: 4,
    },
  ]),

  // ── Kenji Albright · Felix Marchetti · documentary ──────────────────────
  ...reportsFor('s-kenji', 'm-marchetti', [
    {
      n: 1,
      covered: 'Kenji wants to film the community garden near his house. We talked about the difference between a topic and a story.',
      next: 'Scout the location.',
      assignment: 'Visit the garden and list five possible characters or scenes',
      rating: 4,
    },
    {
      n: 2,
      covered: 'Kenji picked a central character, a longtime gardener. We covered release forms and wrote a first shot list.',
      next: 'Test shoot.',
      assignment: 'Film a two-minute test scene',
      rating: 4,
      files: [file('Location release form.pdf', 'pdf')],
    },
    {
      n: 3,
      covered: 'Checkpoint reached: guiding question set. We reviewed the test scene and planned the first interview.',
      next: 'First interview.',
      assignment: 'Record your first interview',
      rating: 5,
    },
    {
      n: 4,
      covered: 'We reviewed the interview audio, fixed microphone placement, and planned extra background footage.',
      next: 'Shoot background footage.',
      assignment: 'Shoot everything on your background footage list',
      rating: 4,
    },
    {
      n: 5,
      covered: 'We logged footage together and started a paper edit: the film’s structure, written out before editing.',
      next: 'Finish the paper edit over break.',
      assignment: 'Finish your paper edit',
      rating: 4,
      files: [file('Paper edit.doc', 'doc')],
    },
    {
      n: 6,
      covered: 'Checkpoint reached: half draft. We watched a five-minute rough cut. The opening is strong.',
      next: 'Pacing and music.',
      assignment: 'Recut the middle section',
      rating: 5,
      files: [file('Rough cut v1.mp4', 'video')],
    },
    {
      n: 7,
      covered: 'We worked on pacing and talked about using original or royalty-free music only.',
      next: 'Full cut for the checkpoint.',
      assignment: 'Record the second interview and finish the full cut',
      rating: 4,
    },
    {
      n: 8,
      covered: 'Checkpoint reached: full draft. Kenji’s nine-minute cut holds together well.',
      next: 'Polish: color, sound and titles.',
      assignment: 'Finish the color and sound pass',
      rating: 5,
      files: [file('Full cut v2.mp4', 'video')],
    },
    {
      n: 9,
      covered: 'Final polish on color, sound mix and titles. Kenji drafted his director’s statement.',
      next: 'Final submission.',
      assignment: 'Export the final film and finish your director’s statement',
      rating: 5,
    },
    {
      n: 10,
      covered:
        'Final submission complete: the finished film plus a one-page director’s statement. We talked about Launch Lab and student film festivals.',
      next: 'Kenji is continuing in Launch Lab to submit the film to festivals.',
      rating: 5,
      files: [file('Common Ground (final).mp4', 'video'), file('Director’s statement.pdf', 'pdf')],
    },
  ]),
]
