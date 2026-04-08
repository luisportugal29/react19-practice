import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/shared/lib/cn'

type CardProps = ComponentPropsWithoutRef<'section'>

export function Card({ className, ...props }: CardProps) {
  return <section className={cn('card', className)} {...props} />
}
