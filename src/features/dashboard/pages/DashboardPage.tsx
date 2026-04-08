import { useQuery } from '@tanstack/react-query'
import { useAuth } from '@/auth/hooks/use-auth'
import { getUserDisplayName } from '@/auth/utils/auth-helpers'
import { getSessionSummary } from '@/features/dashboard/api/get-session'
import {
  formatDateTime,
  formatErrorMessage,
  formatJson,
} from '@/shared/lib/formatters'
import { Button } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Card'
import { StatusPill } from '@/shared/ui/StatusPill'

const securityNotes = [
  'El access token se adjunta solo a llamadas que lo necesitan.',
  'Los tokens viven en sessionStorage, no en Zustand ni en localStorage.',
  'El dashboard usa React Query porque /api/me es server state, no UI state.',
]

export function DashboardPage() {
  const { user, logout } = useAuth()

  const sessionQuery = useQuery({
    queryKey: ['session-summary'],
    queryFn: getSessionSummary,
    enabled: Boolean(user),
  })

  if (!user) {
    return null
  }

  return (
    <section className="page-stack">
      <div className="page-header reveal">
        <StatusPill tone="success">Ruta protegida</StatusPill>
        <h1>Dashboard autenticado</h1>
        <p>
          Bienvenido, <strong>{getUserDisplayName(user.profile)}</strong>. Aqui
          puedes revisar claims, expiracion del token y una llamada real al backend.
        </p>
      </div>

      <div className="grid reveal">
        <Card>
          <p className="eyebrow">Resumen de sesion</p>
          <dl className="definition-list">
            <div>
              <dt>Subject</dt>
              <dd>{user.profile.sub}</dd>
            </div>
            <div>
              <dt>Scopes</dt>
              <dd>{user.scopes.join(', ') || 'Sin scopes'}</dd>
            </div>
            <div>
              <dt>Expira</dt>
              <dd>{formatDateTime(user.expires_at)}</dd>
            </div>
            <div>
              <dt>Issuer</dt>
              <dd>{user.profile.iss ?? 'No disponible'}</dd>
            </div>
          </dl>
        </Card>

        <Card>
          <p className="eyebrow">Estado del recurso protegido</p>
          <StatusPill
            tone={
              sessionQuery.isSuccess
                ? 'success'
                : sessionQuery.isError
                  ? 'danger'
                  : 'warning'
            }
          >
            {sessionQuery.isSuccess
              ? 'Conexion correcta'
              : sessionQuery.isError
                ? 'Fallando'
                : 'Pendiente'}
          </StatusPill>
          <p className="card-copy">
            El endpoint esperado es <code>/api/me</code>. Si aun no existe en tu
            backend, la vista seguira compilando y te mostrara el error de integracion.
          </p>
          <div className="button-row">
            <Button variant="secondary" onClick={() => void sessionQuery.refetch()}>
              Refrescar datos
            </Button>
            <Button variant="ghost" onClick={() => void logout()}>
              Cerrar sesion
            </Button>
          </div>
        </Card>

        <Card>
          <p className="eyebrow">Decisiones de seguridad</p>
          <ul className="stack-list">
            {securityNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid reveal">
        <Card>
          <p className="eyebrow">Claims del usuario autenticado</p>
          <pre className="json-panel">{formatJson(user.profile)}</pre>
        </Card>

        <Card>
          <p className="eyebrow">Respuesta de /api/me</p>
          {sessionQuery.isSuccess ? (
            <pre className="json-panel">{formatJson(sessionQuery.data)}</pre>
          ) : sessionQuery.isError ? (
            <div className="empty-state">
              <p>{formatErrorMessage(sessionQuery.error)}</p>
            </div>
          ) : (
            <div className="empty-state">
              <p>Cargando informacion del recurso protegido...</p>
            </div>
          )}
        </Card>
      </div>
    </section>
  )
}
