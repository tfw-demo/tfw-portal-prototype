import type { Session } from '../data'
import { Pill } from './ui'

export default function AttendancePill({ session }: { session: Session }) {
  if (session.status === 'upcoming') return <Pill tone="quiet">Upcoming</Pill>
  if (session.attendance === 'no-show') return <Pill tone="warning">No-show</Pill>
  if (session.attendance === 'rescheduled') return <Pill tone="attention">Rescheduled</Pill>
  return <Pill tone="good">Attended</Pill>
}
