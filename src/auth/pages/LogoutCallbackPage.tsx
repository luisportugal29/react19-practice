import { useEffect, useEffectEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '@/auth/auth-service'
import { getAuthErrorMessage } from '@/auth/utils/auth-helpers'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { StatusScreen } from '@/shared/ui/StatusScreen'

export function LogoutCallbackPage() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  const completeCallback = useEffectEvent(async () => {
    try {
      await authService.completeSignout()
      navigate('/', { replace: true })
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
        title="No se pudo completar el logout"
        description={error}
        actions={
          <Link className={buttonClassName('primary')} to="/">
            Volver al inicio
          </Link>
        }
      />
    )
  }

  return (
    <StatusScreen
      title="Cerrando sesion"
      description="El proveedor esta terminando la sesion y limpiando el estado local."
    />
  )
}
