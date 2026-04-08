import { Link } from 'react-router-dom'
import { buttonClassName } from '@/shared/ui/button-class-name'
import { StatusScreen } from '@/shared/ui/StatusScreen'

export function NotFoundPage() {
  return (
    <StatusScreen
      title="Ruta no encontrada"
      description="La pagina que buscas no existe dentro de esta base de aprendizaje."
      actions={
        <Link className={buttonClassName('primary')} to="/">
          Volver al inicio
        </Link>
      }
    />
  )
}
