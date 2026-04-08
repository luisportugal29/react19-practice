import type { PropsWithChildren } from 'react'
import { cn } from '@/shared/lib/cn'

type StatusPillTone = 'neutral' | 'success' | 'warning' | 'danger'

type StatusPillProps = PropsWithChildren<{
  tone?: StatusPillTone
  className?: string
}>

export function StatusPill({
  children,
  tone = 'neutral',
  className,
}: StatusPillProps) {
  return (
    <span className={cn('status-pill', `status-pill--${tone}`, className)}>
      {children}
    </span>
  )
}
