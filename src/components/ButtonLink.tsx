import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { buttonStyles, type ButtonVariant } from '../lib/buttonStyles'

// A link styled as a button. Primary = Lagoon Sea, secondary = outlined.
export default function ButtonLink({ to, children, variant = 'primary' }: {
  to: string
  children: ReactNode
  variant?: ButtonVariant
}) {
  return <Link to={to} className={buttonStyles[variant]}>{children}</Link>
}
