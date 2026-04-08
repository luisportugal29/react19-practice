import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/use-auth'
import { Loader } from '@/shared/ui/Loader'

export function RequireAuth() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <section className="centered-panel">
        <Loader label="Sincronizando sesion" />
      </section>
    )
  }

  if (!isAuthenticated) {
    const from = `${location.pathname}${location.search}${location.hash}`
    return <Navigate to="/login" replace state={{ from }} />
  }

  return <Outlet />
}
