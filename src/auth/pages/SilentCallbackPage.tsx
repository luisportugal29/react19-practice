import { useEffect, useEffectEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { authService } from '@/auth/auth-service'
import { getAuthErrorMessage } from '@/auth/utils/auth-helpers'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { StatusScreen } from '@/shared/ui/StatusScreen'

export function SilentCallbackPage() {
  const [error, setError] = useState<string | null>(null)
  const [completed, setCompleted] = useState(false)

  const completeCallback = useEffectEvent(async () => {
    try {
      await authService.completeSilentSignin()
      setCompleted(true)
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
        title="La renovacion silenciosa fallo"
        description={error}
        actions={
          <Link className={buttonClassName('primary')} to="/login">
            Reautenticar
          </Link>
        }
      />
    )
  }

  return (
    <StatusScreen
      title={completed ? 'Sesion renovada' : 'Renovando sesion'}
      description={
        completed
          ? 'El access token fue renovado correctamente.'
          : 'Esperando respuesta del proveedor OIDC dentro del iframe silencioso.'
      }
    />
  )
}
