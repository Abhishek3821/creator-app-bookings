import { Warning } from '@phosphor-icons/react'

export function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p className="field-error" id={id} role="alert">
      <Warning size={14} weight="fill" /> {children}
    </p>
  )
}

export function TextField({ id, error, right, className = '', ...props }) {
  return (
    <div className={`textfield ${error ? 'has-error' : ''} ${className}`}>
      <input id={id} aria-invalid={!!error} aria-describedby={error ? id + '-err' : undefined} {...props} />
      {right}
    </div>
  )
}
