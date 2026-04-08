import { cn } from '@/shared/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'

export function buttonClassName(
  variant: ButtonVariant = 'primary',
  className?: string,
  block = false,
) {
  return cn('button', `button--${variant}`, block && 'button--block', className)
}
