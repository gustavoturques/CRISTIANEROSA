'use client'

import type { ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Campos de formulário acessíveis: label sempre visível, mensagem de erro
 * ligada ao campo por aria-describedby e aria-invalid, e estado de erro
 * comunicado por texto (nunca só por cor).
 */

interface FieldWrapperProps {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  children: ReactNode
  className?: string
}

export function FieldWrapper({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: FieldWrapperProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="font-sans text-[0.78rem] font-medium text-umber">
        {label}
        {required && (
          <span className="ml-1 text-taupe" aria-hidden="true">
            *
          </span>
        )}
        {!required && <span className="ml-2 text-[0.7rem] font-normal text-taupe">(opcional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-[0.75rem] leading-relaxed text-umber-soft">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-start gap-1.5 text-[0.75rem] text-rose">
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </div>
  )
}

const controlClass =
  'w-full rounded-xl border border-sand bg-white px-4 py-3 font-sans text-[0.9rem] text-umber placeholder:text-taupe/60 transition-colors focus:border-taupe focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne aria-[invalid=true]:border-rose'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  error?: string
}

export function TextField({ id, label, hint, error, required, className, ...rest }: InputProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={required} className={className}>
      <input
        {...rest}
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hint && `${fieldId}-hint`, error && `${fieldId}-error`) || undefined}
        className={controlClass}
      />
    </FieldWrapper>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  hint?: string
  error?: string
  options: readonly string[] | { value: string; label: string }[]
  placeholder?: string
}

export function SelectField({
  id,
  label,
  hint,
  error,
  required,
  options,
  placeholder,
  className,
  ...rest
}: SelectProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={required} className={className}>
      <select
        {...rest}
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hint && `${fieldId}-hint`, error && `${fieldId}-error`) || undefined}
        className={cn(controlClass, 'appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10')}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239C7164' stroke-width='1.6' stroke-linecap='round'%3E%3Cpath d='M6 9.5l6 6 6-6'/%3E%3C/svg%3E\")",
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => {
          const value = typeof option === 'string' ? option : option.value
          const optionLabel = typeof option === 'string' ? option : option.label
          return (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          )
        })}
      </select>
    </FieldWrapper>
  )
}

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  hint?: string
  error?: string
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  required,
  className,
  ...rest
}: TextAreaProps) {
  const fieldId = id ?? rest.name ?? label
  return (
    <FieldWrapper id={fieldId} label={label} hint={hint} error={error} required={required} className={className}>
      <textarea
        {...rest}
        id={fieldId}
        required={required}
        rows={rest.rows ?? 4}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(hint && `${fieldId}-hint`, error && `${fieldId}-error`) || undefined}
        className={cn(controlClass, 'resize-y')}
      />
    </FieldWrapper>
  )
}
