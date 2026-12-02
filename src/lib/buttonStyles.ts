// One look for every button and button-style link.

export type ButtonVariant = 'primary' | 'secondary'

const BASE = 'inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 transition-colors'

export const buttonStyles: Record<ButtonVariant, string> = {
  // Large bold text keeps white readable on Lagoon Sea.
  primary: `${BASE} bg-lagoon text-lg font-bold text-white hover:bg-deep-teal`,
  secondary: `${BASE} border border-moss bg-white text-base font-semibold text-deep-teal hover:border-lagoon hover:text-lagoon-dark`,
}
