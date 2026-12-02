import { useState } from 'react'
import { Link } from 'react-router-dom'
import ButtonLink from '../components/ButtonLink'
import { Card, PageHeader, Pill } from '../components/ui'
import {
  adminSummary,
  DEMO_NOW,
  FEATURED,
  FLAG_LABELS,
  fullName,
  getFlags,
  getMentor,
  getSession,
  getStudent,
  mentorName,
  STUDENT_STATUS_LABELS,
  studentStatus,
} from '../data'
import { formatLongDate } from '../lib/format'
import { usePortal } from '../PortalContext'

const NOTES_SHOWN = 3

export default function AdminOverview() {
  const { data } = usePortal()
  const [picked, setPicked] = useState<string>(FEATURED.studentId)
  const summary = adminSummary(data)
  const flags = getFlags(data)
  const notes = data.reports
    .filter((r) => r.privateNote)
    .sort((a, b) => Date.parse(b.submittedAt) - Date.parse(a.submittedAt))
    .slice(0, NOTES_SHOWN)

  const cards = [
    { label: 'Active Fellows', value: summary.activeFellows, tone: 'border-t-bayside' },
    { label: 'Waiting for a match', value: summary.waitingForMatch, tone: 'border-t-sunray', to: '/admin/matching', action: 'Find a match' },
    { label: 'Sessions this week', value: summary.sessionsThisWeek, tone: 'border-t-lagoon' },
    { label: 'Open flags', value: summary.openFlags, tone: 'border-t-coral' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={formatLongDate(DEMO_NOW)} title="Program overview" />

      <ul className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {cards.map((c) => (
          <li key={c.label} className={`rounded-2xl border border-t-8 border-moss/30 bg-white p-5 shadow-sm ${c.tone}`}>
            <p className="text-4xl font-extrabold">{c.value}</p>
            <p className="text-twilight">{c.label}</p>
            {c.to && c.value > 0 && (
              <Link to={c.to} className="font-semibold text-lagoon-dark underline">{c.action}</Link>
            )}
          </li>
        ))}
      </ul>

      <Card title="Flags">
        {flags.length === 0 ? (
          <p className="text-twilight">Nothing needs attention right now.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="block w-full text-left lg:table">
              <thead className="hidden text-twilight lg:table-header-group">
                <tr className="border-b border-moss/30">
                  <th scope="col" className="py-2 pr-4 font-semibold">Flag</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">Student</th>
                  <th scope="col" className="py-2 pr-4 font-semibold">What happened</th>
                  <th scope="col" className="py-2"><span className="sr-only">Open</span></th>
                </tr>
              </thead>
              <tbody className="block divide-y divide-moss/20 lg:table-row-group">
                {flags.map((f) => {
                  const name = fullName(getStudent(data, f.studentId)!)
                  return (
                    <tr key={f.id} className="block py-4 lg:table-row">
                      <td className="block py-1 lg:table-cell lg:py-4 lg:pr-4">
                        <Pill tone={f.severity === 'high' ? 'warning' : 'attention'}>{FLAG_LABELS[f.kind]}</Pill>
                      </td>
                      <td className="block py-1 font-bold lg:table-cell lg:py-4 lg:pr-4">{name}</td>
                      <td className="block py-1 lg:table-cell lg:py-4 lg:pr-4">{f.detail}</td>
                      <td className="block py-1 lg:table-cell lg:py-4 lg:text-right">
                        <Link
                          to={`/student?student=${f.studentId}`}
                          aria-label={`Open ${name}`}
                          className="font-semibold text-lagoon-dark underline"
                        >
                          Open
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <Card title="Open a student">
          <label htmlFor="student-picker" className="text-twilight">Choose a student</label>
          <select
            id="student-picker"
            value={picked}
            onChange={(e) => setPicked(e.target.value)}
            className="mt-1 mb-4 w-full rounded-xl border border-moss bg-white px-4 py-3"
          >
            {data.students.map((s) => (
              <option key={s.id} value={s.id}>
                {fullName(s)} ({STUDENT_STATUS_LABELS[studentStatus(data, s)]})
              </option>
            ))}
          </select>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={`/student?student=${picked}`}>Student view</ButtonLink>
            <ButtonLink to={`/parent?student=${picked}`} variant="secondary">Parent view</ButtonLink>
          </div>
        </Card>

        <Card title="Private notes from mentors">
          {notes.length === 0 && <p className="text-twilight">No notes yet.</p>}
          <ul className="divide-y divide-moss/20">
            {notes.map((r) => (
              <li key={r.id} className="py-4 first:pt-0 last:pb-0">
                <p className="font-bold">
                  {fullName(getStudent(data, r.studentId)!)}, Session {getSession(data, r.sessionId)?.number}
                </p>
                <p>{r.privateNote}</p>
                <p className="text-twilight">{mentorName(getMentor(data, r.mentorId)!)}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
