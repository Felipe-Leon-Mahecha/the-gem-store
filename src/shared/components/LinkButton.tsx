import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { buttonClasses, type ButtonSize, type ButtonVariant } from './Button'

export interface LinkButtonProps extends LinkProps {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: ReactNode
}

/** Enlace con la apariencia de Button (sin anidar <button> dentro de <a>). */
export function LinkButton({
  variant = 'secondary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  className,
  children,
  ...rest
}: LinkButtonProps) {
  return (
    <Link className={buttonClasses({ variant, size, fullWidth, className })} {...rest}>
      {leftIcon}
      <span>{children}</span>
    </Link>
  )
}
