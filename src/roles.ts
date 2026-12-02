// The four demo roles, their home screens, and their side-nav links.

export type Role = 'student' | 'parent' | 'mentor' | 'admin'

export interface NavItem {
  label: string
  to: string
  /** Only highlight when the URL matches exactly (used for home links). */
  end?: boolean}

export interface RoleInfo {
  label: string
  description: string
  home: string
  nav: NavItem[]
}

export const ROLE_ORDER: Role[] = ['admin', 'mentor', 'parent', 'student']

export const ROLES: Record<Role, RoleInfo> = {
  student: {
    label: 'Student',
    description: 'Fellow view',
    home: '/student',
    nav: [
      { label: 'My dashboard', to: '/student', end: true },
      { label: 'Sessions', to: '/student/sessions' },
    ],
  },
  parent: {
    label: 'Parent',
    description: 'Parent view',
    home: '/parent',
    nav: [
      { label: 'Progress', to: '/parent', end: true },
      { label: 'Session reports', to: '/parent/sessions' },
    ],
  },
  mentor: {
    label: 'Mentor',
    description: 'Mentor view',
    home: '/mentor',
    nav: [
      { label: 'My dashboard', to: '/mentor', end: true },
      { label: 'Submit a report', to: '/mentor/report' },
    ],
  },
  admin: {
    label: 'TFW Admin',
    description: 'Staff view',
    home: '/admin',
    nav: [
      { label: 'Overview', to: '/admin', end: true },
      { label: 'Matching', to: '/admin/matching' },
      { label: 'Mentor pipeline', to: '/admin/pipeline' },
    ],
  },
}

export function isRole(value: string | undefined): value is Role {
  return value === 'student' || value === 'parent' || value === 'mentor' || value === 'admin'
}
