import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/use-auth'
import { getUserDisplayName } from '@/auth/utils/auth-helpers'
import { env } from '@/shared/config/env'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { StatusPill } from '@/shared/ui/StatusPill'
import { useUiStore } from '@/state/ui-store'

const navigation = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/learn', label: 'Repaso', end: false },
  { to: '/login', label: 'Auth', end: false },
  { to: '/dashboard', label: 'Dashboard', end: false },
]

export function AppShell() {
  const auth = useAuth()
  const sidebarOpen = useUiStore((state) => state.sidebarOpen)
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen)

  return (
    <div className="shell">
      <aside className={cn('sidebar', sidebarOpen && 'sidebar--open')}>
        <div className="sidebar__brand">
          <p className="eyebrow">React 2026 Foundation</p>
          <h2>Arquitectura para crecer</h2>
          <p className="card-copy">
            Base SPA con routing, auth PKCE, server state y UI state separados.
          </p>
        </div>

        <nav className="sidebar__nav" aria-label="Principal">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn('nav-link', isActive && 'nav-link--active')
              }
              onClick={() => setSidebarOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Card className="sidebar__note">
          <p className="eyebrow">Auth server</p>
          <p className="card-copy">{env.authAuthority}</p>
          <p className="small-copy">
            sessionStorage para tokens, localStorage solo para preferencias visuales.
          </p>
        </Card>
      </aside>

      <button
        type="button"
        className={cn('sidebar-backdrop', sidebarOpen && 'sidebar-backdrop--open')}
        onClick={() => setSidebarOpen(false)}
        aria-label="Cerrar navegacion lateral"
      />

      <div className="shell__body">
        <header className="topbar">
          <div>
            <p className="eyebrow">Workspace</p>
            <h1 className="topbar__title">{env.appName}</h1>
          </div>

          <div className="topbar__actions">
            <StatusPill tone={auth.isAuthenticated ? 'success' : 'neutral'}>
              {auth.isAuthenticated && auth.user
                ? getUserDisplayName(auth.user.profile)
                : auth.isLoading
                  ? 'Sincronizando'
                  : 'Visitante'}
            </StatusPill>

            <Button variant="secondary" onClick={toggleSidebar}>
              Menu
            </Button>

            {auth.isAuthenticated ? (
              <Button variant="ghost" onClick={() => void auth.logout()}>
                Logout
              </Button>
            ) : null}
          </div>
        </header>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
