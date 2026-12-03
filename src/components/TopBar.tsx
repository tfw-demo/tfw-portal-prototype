import { Link } from 'react-router-dom'
import { ROLES, type Role } from '../roles'
import RoleSwitcher from './RoleSwitcher'
import Wordmark from './Wordmark'

export default function TopBar({ role }: { role: Role }) {
  return (
    <header className="sticky top-0 z-20 border-b border-moss/30 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="flex items-center gap-4">
          <Link to={ROLES[role].home} aria-label="The Foreword home">
            <Wordmark />
          </Link>
          <span className="hidden whitespace-nowrap rounded-full bg-sunray/30 px-3 py-1 text-base font-semibold text-deep-teal xl:inline">
            Prototype · mock data
          </span>
        </div>
        <RoleSwitcher role={role} />
      </div>
    </header>
  )
}
