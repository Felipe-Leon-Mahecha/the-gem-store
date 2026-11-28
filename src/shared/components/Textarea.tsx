import { useId, type TextareaHTMLAttributes } from 'react'
import { cn } from '../utils/cn'
import type { FieldExtras } from './Input'

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    FieldExtras {
  wrapperClassName?: string
}

export function Textarea({
  label,
  error,
  hint,
  id,
  className,
  wrapperClassName,
  rows = 4,
  ...rest
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const describedBy = error
    ? `${textareaId}-error`
    : hint
      ? `${textareaId}-hint`
      : undefined

  return (
    <div className={cn('flex w-full flex-col gap-1', wrapperClassName)}>
      {label ? (
        <label htmlFor={textareaId} className="text-sm font-semibold text-content-muted">
          {label}
        </label>
      ) : null}
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'focus-ring w-full rounded-xl border bg-base px-3 py-2 text-content placeholder:text-content-muted/60',
          error ? 'border-accent-red' : 'border-line focus:border-accent-cyan',
          className,
        )}
        {...rest}
      />
      {error ? (
        <p id={`${textareaId}-error`} role="alert" className="text-sm font-semibold text-accent-red">
          {error}
        </p>
      ) : hint ? (
        <p id={`${textareaId}-hint`} className="text-sm text-content-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
