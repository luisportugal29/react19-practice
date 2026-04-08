import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/use-auth'
import { getUserDisplayName } from '@/auth/utils/auth-helpers'
import { Button } from '@/shared/ui/Button'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { Card } from '@/shared/ui/Card'
import { StatusPill } from '@/shared/ui/StatusPill'

type LoginRouteState = {
  from?: string
}

const steps = [
  'La SPA redirige al Authorization Server sin usar client secret.',
  'El navegador envia el code challenge derivado del code verifier.',
  'Spring devuelve un authorization code a /auth/callback.',
  'oidc-client-ts canjea el code por tokens y los deja en sessionStorage.',
]

const springChecklist = [
  'Registrar el cliente como publico y habilitar authorization_code.',
  'Exigir PKCE (proof key) en el cliente registrado.',
  'Configurar redirect URIs para /auth/callback y, si usas renew, /auth/silent/callback.',
  'Exponer un endpoint protegido, por ejemplo /api/me, para validar el access token.',
]

export function LoginPage() {
  const auth = useAuth()
  const location = useLocation()
  const returnTo = (location.state as LoginRouteState | null)?.from ?? '/dashboard'

  console.log(returnTo)

  if (auth.isAuthenticated && auth.user) {
    return (
      <section className="page-stack">
        <div className="page-header reveal">
          <StatusPill tone="success">Sesion activa</StatusPill>
          <h1>Ya existe una sesion valida</h1>
          <p>
            Estas autenticado como <strong>{getUserDisplayName(auth.user.profile)}</strong>.
          </p>
        </div>

        <div className="button-row">
          <Link className={buttonClassName('primary')} to="/dashboard">
            Ir al dashboard
          </Link>
          <Button variant="secondary" onClick={() => void auth.logout()}>
            Cerrar sesion
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="page-stack">
      <div className="page-header reveal">
        <StatusPill tone="warning">OAuth2 Authorization Code + PKCE</StatusPill>
        <h1>Flujo de login para una SPA moderna</h1>
        <p>
          Este proyecto queda listo para hablar con un Authorization Server de
          Spring Security sin exponer secretos en el frontend.
        </p>
      </div>

      <div className="grid reveal">
        <Card>
          <p className="eyebrow">Pasos del flujo</p>
          <ol className="number-list">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Card>

        <Card>
          <p className="eyebrow">Checklist del servidor Spring</p>
          <ul className="stack-list">
            {springChecklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </div>

      {auth.error ? (
        <Card className="card--danger">
          <p className="eyebrow">Ultimo error de autenticacion</p>
          <p>{auth.error}</p>
        </Card>
      ) : null}

      <div className="button-row">
        <Button onClick={() => void auth.login(returnTo)}>Iniciar sesion</Button>
        <Link className={buttonClassName('ghost')} to="/learn">
          Repasar React antes
        </Link>
      </div>
    </section>
  )
}
