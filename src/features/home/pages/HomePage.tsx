import { Link } from 'react-router-dom'
import { useAuth } from '@/auth/hooks/use-auth'
import { getUserDisplayName } from '@/auth/utils/auth-helpers'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { Card } from '@/shared/ui/Card'
import { StatusPill } from '@/shared/ui/StatusPill'

const pillars = [
  {
    title: 'Routing',
    description:
      'Layouts anidados, rutas protegidas y paginas de callback separadas del shell principal.',
  },
  {
    title: 'Security',
    description:
      'OAuth2 Authorization Code + PKCE con oidc-client-ts y una configuracion amigable para Spring Security.',
  },
  {
    title: 'State',
    description:
      'Zustand para preferencias de UI y TanStack Query para datos del servidor.',
  },
  {
    title: 'DX',
    description:
      'TypeScript estricto, alias, Zod para env/configuracion y Vitest listo para crecer.',
  },
]

const projectTree = `src/
  app/
    providers/
    router/
  auth/
    pages/
    hooks/
  features/
    home/
    learning/
    dashboard/
  shared/
    api/
    config/
    ui/
  state/
  styles/`

export function HomePage() {
  const { isAuthenticated, user } = useAuth()

  return (
    <section className="page-stack">
      <div className="hero reveal">
        <div className="hero__copy">
          <StatusPill tone="success">React 19.2 + Vite 8 + Router 7</StatusPill>
          <h1>Base escalable para aprender React en 2026</h1>
          <p>
            Esta plantilla combina organizacion por dominios, seguridad moderna
            y una interfaz minimalista para que puedas retomar bases de React y
            crecer hacia una app real.
          </p>
          {isAuthenticated && user ? (
            <p className="muted">
              Sesion actual: <strong>{getUserDisplayName(user.profile)}</strong>
            </p>
          ) : null}
          <div className="button-row">
            <Link className={buttonClassName('primary')} to="/learn">
              Repasar fundamentos
            </Link>
            <Link className={buttonClassName('secondary')} to="/login">
              Revisar auth PKCE
            </Link>
            {isAuthenticated ? (
              <Link className={buttonClassName('ghost')} to="/dashboard">
                Abrir dashboard
              </Link>
            ) : null}
          </div>
        </div>

        <Card className="code-panel">
          <p className="eyebrow">Estructura sugerida</p>
          <pre>{projectTree}</pre>
        </Card>
      </div>

      <div className="grid reveal">
        {pillars.map((pillar) => (
          <Card key={pillar.title}>
            <p className="eyebrow">{pillar.title}</p>
            <h2>{pillar.title}</h2>
            <p className="card-copy">{pillar.description}</p>
          </Card>
        ))}
      </div>

      <div className="grid reveal">
        <Card>
          <p className="eyebrow">Que cambiaste respecto a React 2022</p>
          <ul className="stack-list">
            <li>La data remota rara vez se maneja solo con useEffect y useState.</li>
            <li>Layouts y guards en el router reemplazan mucha condicion suelta.</li>
            <li>Context sigue vivo, pero conviene reservarlo para estado transversal.</li>
            <li>React 19 reduce la obsesion por useMemo y abre paso a patrones mas simples.</li>
          </ul>
        </Card>

        <Card>
          <p className="eyebrow">Siguiente paso recomendado</p>
          <p className="card-copy">
            Empieza por <code>/learn</code>, luego revisa <code>/login</code> y
            termina en <code>/dashboard</code> para ver la separacion entre UI
            state, auth state y server state.
          </p>
        </Card>
      </div>
    </section>
  )
}
