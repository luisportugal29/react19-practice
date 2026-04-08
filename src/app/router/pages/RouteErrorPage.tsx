import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { formatErrorMessage } from '@/shared/lib/formatters'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { StatusScreen } from '@/shared/ui/StatusScreen'

export function RouteErrorPage() {
  const error = useRouteError()

  if (isRouteErrorResponse(error)) {
    return (
      <StatusScreen
        tone="danger"
        title={`Error ${error.status}`}
        description={error.statusText || 'La ruta fallo al resolverse.'}
        actions={
          <Link className={buttonClassName('primary')} to="/">
            Ir al inicio
          </Link>
        }
      />
    )
  }

  return (
    <StatusScreen
      tone="danger"
      title="Ocurrio un error inesperado"
      description={formatErrorMessage(error)}
      actions={
        <Link className={buttonClassName('primary')} to="/">
          Reiniciar navegacion
        </Link>
      }
    />
  )
}
