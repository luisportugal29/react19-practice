import type { ButtonHTMLAttributes } from 'react'
import {
  buttonClassName,
  type ButtonVariant,
} from '@/shared/ui/button-class-name'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  block?: boolean
}

export function Button({
  className,
  variant = 'primary',
  type = 'button',
  block = false,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClassName(variant, className, block)}
      {...props}
    />
  )
}
