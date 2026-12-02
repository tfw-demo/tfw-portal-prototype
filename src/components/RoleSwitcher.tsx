import { useNavigate } from 'react-router-dom'
import { ROLES, ROLE_ORDER, type Role } from '../roles'

// Lets the presenter jump between the four views. Each role lands on its home screen.
export default function RoleSwitcher({ role }: { role: Role }) {
  const navigate = useNavigate()

  return (
    <>
      {/* Wide screens: segmented buttons */}
      <div
        role="group"
        aria-label="Switch view"
        className="hidden items-center gap-1 rounded-full bg-deep-teal/5 p-1 ring-1 ring-moss/40 md:flex"
      >
        {ROLE_ORDER.map((r) => {
          const active = r === role
          return (
            <button
              key={r}
              type="button"
              aria-pressed={active}
              onClick={() => navigate(ROLES[r].home)}
              className={`rounded-full px-4 py-2 text-base font-semibold transition-colors ${
                active
                  ? 'bg-deep-teal text-white shadow-sm'
                  : 'text-twilight hover:bg-white hover:text-deep-teal'
              }`}
            >
              {ROLES[r].label}
            </button>
          )
        })}
      </div>

      {/* Narrow screens: dropdown */}
      <label className="flex items-center gap-2 md:hidden">
        <span className="sr-only">Switch view</span>
        <select
          value={role}
          onChange={(e) => navigate(ROLES[e.target.value as Role].home)}
          className="rounded-full border border-moss/60 bg-white px-4 py-2 text-base font-semibold text-deep-teal"
        >
          {ROLE_ORDER.map((r) => (
            <option key={r} value={r}>
              {ROLES[r].label}
            </option>
          ))}
        </select>
      </label>
    </>
  )
}
