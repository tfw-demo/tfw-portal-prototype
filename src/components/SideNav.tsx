import { NavLink } from 'react-router-dom'
import { useViewedStudent } from '../PortalContext'
import { ROLES, type NavItem, type Role } from '../roles'

function NavItemLink({ item }: { item: NavItem }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `block whitespace-nowrap rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
          isActive
            ? 'bg-deep-teal text-white'
            : 'text-twilight hover:bg-white hover:text-deep-teal'
        }`
      }
    >
      {item.label}
    </NavLink>
  )
}

export default function SideNav({ role }: { role: Role }) {
  const info = ROLES[role]
  const { link } = useViewedStudent()
  // Student and Parent menus keep whichever student is open.
  const keepsStudent = role === 'student' || role === 'parent'
  return (
    <nav aria-label={`${info.label} navigation`} className="md:w-52 md:shrink-0">
      <p className="mb-3 hidden px-4 text-base font-bold text-twilight md:block">
        {info.description}
      </p>
      <ul className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:gap-1 md:overflow-visible md:pb-0">
        {info.nav.map((item) => (
          <li key={item.to}>
            <NavItemLink item={keepsStudent ? { ...item, to: link(item.to) } : item} />
          </li>
        ))}
        <li className="md:mt-6 md:border-t md:border-moss/30 md:pt-4">
          <NavItemLink item={{ label: 'About this prototype', to: '/about' }} />
        </li>
      </ul>
    </nav>
  )
}
