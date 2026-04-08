import { cn } from '@/shared/lib/cn'

type LoaderProps = {
  label?: string
  className?: string
}

export function Loader({ label = 'Cargando', className }: LoaderProps) {
  return (
    <div className={cn('loader-wrap', className)} role="status" aria-live="polite">
      <span className="loader" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
