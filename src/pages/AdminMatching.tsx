import ButtonLink from '../components/ButtonLink'
import { Avatar, Button, Card, PageHeader, Pill } from '../components/ui'
import {
  FEATURED,
  fullName,
  getMentor,
  mentorLoad,
  mentorName,
  mentorOf,
  parentOf,
  PROJECT_TYPE_LABELS,
} from '../data'
import { formatDate } from '../lib/format'
import { usePortal } from '../PortalContext'

const FIT_TONE = { 'Strong fit': 'good', 'Good fit': 'attention', 'Possible fit': 'quiet' } as const

export default function AdminMatching() {
  const { data, assignMentor } = usePortal()
  // The new applicant stays on screen after matching, so the confirmation is visible.
  const student = data.students.find((s) => s.application)
  if (!student?.application) {
    return (
      <div className="space-y-6">
        <PageHeader eyebrow="Matching" title="No one is waiting for a match" />
        <ButtonLink to="/admin">Back to overview</ButtonLink>
      </div>
    )
  }
  const { application } = student
  const assigned = mentorOf(data, student)
  const parent = parentOf(data, student.id)
  const suggestions = data.matchSuggestions
    .filter((m) => m.studentId === student.id)
    .sort((a, b) => a.rank - b.rank)

  function assign(mentorId: string) {
    assignMentor(student!.id, mentorId)
    window.scrollTo(0, 0)
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Matching" title={assigned ? `${student.firstName} has a mentor` : `Find a mentor for ${student.firstName}`} />

      <div role="status" className="empty:hidden">
        {assigned && (
          <Card className="border-l-8 border-l-bayside">
            <p className="mb-5 text-lg">
              <strong>{fullName(student)}</strong> is matched with <strong>{mentorName(assigned)}</strong>.
              The next step is scheduling Session 1.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/admin">Back to overview</ButtonLink>
              <ButtonLink to={`/student?student=${student.id}`} variant="secondary">See {student.firstName}’s page</ButtonLink>
              {assigned.id === FEATURED.mentorId && (
                <ButtonLink to="/mentor" variant="secondary">See the mentor view</ButtonLink>
              )}
            </div>
          </Card>
        )}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
        <Card
          title={fullName(student)}
          aside={<Pill tone={assigned ? 'good' : 'attention'}>{assigned ? 'Matched' : 'Waiting'}</Pill>}
        >
          <dl className="space-y-4">
            <div>
              <dt className="text-twilight">Grade</dt>
              <dd className="font-semibold">{student.grade}</dd>
            </div>
            <div>
              <dt className="text-twilight">Interests</dt>
              <dd className="font-semibold">{student.interests.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-twilight">Project idea</dt>
              <dd className="font-semibold">{student.project.title}</dd>
              <dd>{student.project.summary}</dd>
            </div>
            <div>
              <dt className="text-twilight">Preferred project type</dt>
              <dd className="font-semibold">{PROJECT_TYPE_LABELS[application.preferredType]}</dd>
            </div>
            <div>
              <dt className="text-twilight">Availability</dt>
              <dd className="font-semibold">{application.availability.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-twilight">In {student.firstName}’s words</dt>
              <dd className="mt-1 rounded-xl bg-paper p-4">“{application.inTheirWords}”</dd>
            </div>
            <div>
              <dt className="text-twilight">Applied</dt>
              {/* Noon keeps the date the same in Eastern Time. */}
              <dd className="font-semibold">{formatDate(`${application.submittedOn}T12:00:00-05:00`)}</dd>
            </div>
            {parent && (
              <div>
                <dt className="text-twilight">{parent.relationship}</dt>
                <dd className="font-semibold">{fullName(parent)}</dd>
              </div>
            )}
          </dl>
        </Card>

        <div className="space-y-4">
          <h2 className="text-xl font-bold">Suggested mentors</h2>
          {suggestions.map((m) => {
            const mentor = getMentor(data, m.mentorId)!
            const load = mentorLoad(data, mentor.id)
            const chosen = assigned?.id === mentor.id
            return (
              <Card key={mentor.id} className={chosen ? 'ring-2 ring-bayside' : assigned ? 'opacity-70' : ''}>
                <div className="flex gap-4">
                  <Avatar person={mentor} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-bold">{m.rank}. {mentorName(mentor)}</h3>
                      <Pill tone={FIT_TONE[m.fit]}>{m.fit}</Pill>
                    </div>
                    <p className="font-semibold text-lagoon-dark">{mentor.field}</p>
                    <p>Free {mentor.availability.join(', ')}</p>
                    <p>{load.current} of {load.limit} students</p>
                    <p className="mt-3 font-semibold">Why this match</p>
                    <p className="mb-4 text-twilight">{m.why}</p>
                    {chosen && <Pill tone="good">Assigned</Pill>}
                    {!assigned && <Button onClick={() => assign(mentor.id)}>Assign mentor</Button>}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
