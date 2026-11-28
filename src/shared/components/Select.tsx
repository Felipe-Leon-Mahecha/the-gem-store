import { useId, type ReactNode, type SelectHTMLAttributes } from 'react'
import { cn } from '../utils/cn'
import type { FieldExtras } from './Input'

export interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement>,
    FieldExtras {
  children: ReactNode
  wrapperClassName?: string
}

export function Select({
  label,
  error,
  hint,
  id,
  className,
  wrapperClassName,
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const describedBy = error
    ? `${selectId}-error`
    : hint
      ? `${selectId}-hint`
      : undefined

  return (
    <div className={cn('flex w-full flex-col gap-1', wrapperClassName)}>
      {label ? (
        <label htmlFor={selectId} className="text-sm font-semibold text-content-muted">
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'focus-ring min-h-11 w-full rounded-xl border bg-base px-3 text-content',
          error ? 'border-accent-red' : 'border-line focus:border-accent-cyan',
          className,
        )}
        {...rest}
      >
        {children}
      </select>
      {error ? (
        <p id={`${selectId}-error`} role="alert" className="text-sm font-semibold text-accent-red">
          {error}
        </p>
      ) : hint ? (
        <p id={`${selectId}-hint`} className="text-sm text-content-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
