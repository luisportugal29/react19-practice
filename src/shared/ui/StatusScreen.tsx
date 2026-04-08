import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'
import { Card } from '@/shared/ui/Card'

type StatusScreenTone = 'neutral' | 'danger'

type StatusScreenProps = {
  title: string
  description: string
  tone?: StatusScreenTone
  actions?: ReactNode
}

export function StatusScreen({
  title,
  description,
  tone = 'neutral',
  actions,
}: StatusScreenProps) {
  return (
    <main className="status-page">
      <Card className={cn('status-card', tone === 'danger' && 'card--danger')}>
        <p className="eyebrow">Estado</p>
        <h1>{title}</h1>
        <p className="card-copy">{description}</p>
        {actions ? <div className="button-row">{actions}</div> : null}
      </Card>
    </main>
  )
}
