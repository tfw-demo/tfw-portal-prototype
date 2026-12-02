import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { isRole, type Role } from '../roles'
import SideNav from './SideNav'
import TopBar from './TopBar'

// The shell around every screen: top bar, side nav, and the page itself.
// The current role comes from the first part of the URL (#/mentor/...).
// Shared pages like /about keep whichever role was last active.
export default function Layout() {
  const { pathname } = useLocation()
  const segment = pathname.split('/')[1]
  const [lastRole, setLastRole] = useState<Role>('admin')
  const role: Role = isRole(segment) ? segment : lastRole

  useEffect(() => {
    if (isRole(segment)) setLastRole(segment)
  }, [segment])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="min-h-screen">
      <TopBar role={role} />
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-8 md:py-10">
        <SideNav role={role} />
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
