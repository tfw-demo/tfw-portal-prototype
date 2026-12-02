import { PageHeader } from '../components/ui'
import { mentorName, PIPELINE_STAGES, type Mentor, type MentorApplicant } from '../data'
import { usePortal } from '../PortalContext'

const MOVE_BUTTON =
  'cursor-pointer rounded-full border border-moss/60 px-3 py-1 font-semibold hover:border-lagoon hover:text-lagoon-dark'

function PersonDetails({ person }: { person: Mentor | MentorApplicant }) {
  return (
    <>
      <p className="font-bold">{mentorName(person)}</p>
      <p className="font-semibold text-lagoon-dark">{person.field}</p>
      <p>{person.degree}</p>
      <p className="text-twilight">{person.source}</p>
    </>
  )
}

export default function MentorPipeline() {
  const { data, moveApplicant, toast } = usePortal()

  function move(applicant: MentorApplicant, stageIndex: number) {
    const stage = PIPELINE_STAGES[stageIndex]
    moveApplicant(applicant.id, stage.id)
    toast(`${mentorName(applicant)} moved to ${stage.label}.`)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Mentor pipeline"
        title="Where future mentors come from"
        intro="Move applicants along as they finish each step."
      />
      <div className="overflow-x-auto pb-3">
        <ol className="grid min-w-200 grid-cols-5 items-start gap-3">
          {PIPELINE_STAGES.map((stage, i) => {
            const applicants = data.applicants.filter((a) => a.stage === stage.id)
            // The Active column also lists mentors already working with TFW.
            const current = stage.id === 'active' ? data.mentors : []
            return (
              <li key={stage.id} className="rounded-2xl bg-moss/15 p-3">
                <div className="mb-3 flex min-h-12 items-center justify-between gap-2 px-1">
                  <h2 className="font-bold">{stage.label}</h2>
                  <span className="font-bold text-twilight">{applicants.length + current.length}</span>
                </div>
                <ul className="space-y-3">
                  {applicants.map((a) => (
                    <li key={a.id} className="rounded-xl border-l-4 border-sunray bg-white p-3 shadow-sm">
                      <PersonDetails person={a} />
                      <div className="mt-3 flex flex-wrap gap-2">
                        {i > 0 && (
                          <button
                            type="button"
                            className={MOVE_BUTTON}
                            aria-label={`Move ${mentorName(a)} back to ${PIPELINE_STAGES[i - 1].label}`}
                            onClick={() => move(a, i - 1)}
                          >
                            ← Back
                          </button>
                        )}
                        {i < PIPELINE_STAGES.length - 1 && (
                          <button
                            type="button"
                            className={MOVE_BUTTON}
                            aria-label={`Move ${mentorName(a)} to ${PIPELINE_STAGES[i + 1].label}`}
                            onClick={() => move(a, i + 1)}
                          >
                            Next →
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                  {current.map((m) => (
                    <li key={m.id} className="rounded-xl border-l-4 border-bayside bg-white p-3 shadow-sm">
                      <PersonDetails person={m} />
                    </li>
                  ))}
                  {applicants.length + current.length === 0 && (
                    <li className="px-1 py-4 text-twilight">No one here right now.</li>
                  )}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
