import { useEffect, useEffectEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '@/auth/auth-service'
import { useAuth } from '@/auth/hooks/use-auth'
import {
  getAuthErrorMessage,
  resolveReturnTo,
} from '@/auth/utils/auth-helpers'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { StatusScreen } from '@/shared/ui/StatusScreen'

export function AuthCallbackPage() {
  const navigate = useNavigate()
  const { refreshSession } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const completeCallback = useEffectEvent(async () => {
    try {
      const user = await authService.completeSignin()
      await refreshSession()
      navigate(resolveReturnTo(user), { replace: true })
    } catch (cause) {
      setError(getAuthErrorMessage(cause))
    }
  })

  useEffect(() => {
    void completeCallback()
  }, [])

  if (error) {
    return (
      <StatusScreen
        tone="danger"
        title="No se pudo completar la autenticacion"
        description={error}
        actions={
          <Link className={buttonClassName('primary')} to="/login">
            Volver al login
          </Link>
        }
      />
    )
  }

  return (
    <StatusScreen
      title="Procesando autenticacion"
      description="Canjeando el authorization code por tokens y restaurando la sesion local."
    />
  )
}
