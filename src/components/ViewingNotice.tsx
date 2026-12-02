import { Link } from 'react-router-dom'
import { fullName } from '../data'
import { useViewedStudent } from '../PortalContext'

// Shown when the presenter has opened someone other than the featured student.
export default function ViewingNotice() {
  const { student, isFeatured } = useViewedStudent()
  if (isFeatured) return null
  return (
    <p className="rounded-xl bg-deep-teal/10 px-4 py-3">
      Viewing <strong>{fullName(student)}</strong>.{' '}
      <Link to="/admin" className="font-semibold underline">Back to TFW Admin</Link>
    </p>
  )
}
