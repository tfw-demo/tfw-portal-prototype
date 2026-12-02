// Small building blocks shared by every screen.

import type { ReactNode } from 'react'
import { initials, type SharedFile } from '../data'
import { buttonStyles, type ButtonVariant } from '../lib/buttonStyles'
import { usePortal } from '../PortalContext'

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header>
      <p className="text-base font-bold text-lagoon-dark">{eyebrow}</p>
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h1>
      {intro && <p className="mt-2 max-w-2xl text-lg text-twilight">{intro}</p>}
    </header>
  )
}

export function Card({ title, aside, children, className = '' }: {
  title?: string
  aside?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`rounded-2xl border border-moss/30 bg-white p-6 shadow-sm ${className}`}>
      {title && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold">{title}</h2>
          {aside}
        </div>
      )}
      {children}
    </section>
  )
}

const TONES = {
  good: 'bg-bayside/30',
  attention: 'bg-sunray/40',
  warning: 'bg-coral/50',
  quiet: 'bg-moss/15',
}
export type Tone = keyof typeof TONES

export function Pill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-base font-semibold whitespace-nowrap text-deep-teal ${TONES[tone]}`}>
      {children}
    </span>
  )
}

/** Photo placeholder showing a person's initials. */
export function Avatar({ person }: { person: { firstName: string; lastName: string } }) {
  return (
    <span
      aria-hidden
      className="flex size-16 shrink-0 items-center justify-center rounded-full bg-bayside/40 text-xl font-bold text-deep-teal"
    >
      {initials(person)}
    </span>
  )
}

export function Button({ onClick, children, variant = 'primary' }: {
  onClick: () => void
  children: ReactNode
  variant?: ButtonVariant
}) {
  return (
    <button type="button" onClick={onClick} className={buttonStyles[variant]}>
      {children}
    </button>
  )
}

/** Fake file: clicking only shows a message. */
export function FileChip({ file }: { file: SharedFile }) {
  const { toast } = usePortal()
  return (
    <button
      type="button"
      onClick={() => toast(`Demo only: “${file.name}” would open here.`)}
      className="cursor-pointer rounded-xl border border-moss/50 bg-paper px-4 py-2 text-left text-base font-semibold hover:border-lagoon hover:text-lagoon-dark"
    >
      <span className="mr-2 text-twilight">{file.kind}</span>
      {file.name}
    </button>
  )
}
