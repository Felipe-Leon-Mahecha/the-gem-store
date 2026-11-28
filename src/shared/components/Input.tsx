import { useId, type InputHTMLAttributes } from 'react'
import { cn } from '../utils/cn'

export interface FieldExtras {
  label?: string
  error?: string
  hint?: string
}

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement>,
    FieldExtras {
  wrapperClassName?: string
}

export function Input({
  label,
  error,
  hint,
  id,
  className,
  wrapperClassName,
  ...rest
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined

  return (
    <div className={cn('flex w-full flex-col gap-1', wrapperClassName)}>
      {label ? (
        <label htmlFor={inputId} className="text-sm font-semibold text-content-muted">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'focus-ring min-h-11 w-full rounded-xl border bg-base px-3 text-content placeholder:text-content-muted/60',
          error ? 'border-accent-red' : 'border-line focus:border-accent-cyan',
          className,
        )}
        {...rest}
      />
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-sm font-semibold text-accent-red">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-sm text-content-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
