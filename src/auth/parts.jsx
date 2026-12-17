import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Eye, EyeSlash } from '@phosphor-icons/react'
import { TextField } from './Field'

export function BackRow({ to }) {
  const navigate = useNavigate()
  return (
    <button type="button" className="back-btn" onClick={() => navigate(to)} aria-label="Go back">
      <ArrowLeft size={16} />
    </button>
  )
}

export function EmailChip({ email }) {
  const navigate = useNavigate()
  return (
    <div className="email-chip">
      <span>{email}</span>
      <button type="button" onClick={() => navigate('/login')}>Edit</button>
    </div>
  )
}

export function Heading({ title, sub }) {
  return (
    <div className="auth-heading">
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  )
}

export function PasswordInput({ id, value, onChange, error, placeholder, autoComplete }) {
  const [show, setShow] = useState(false)
  return (
    <TextField
      id={id} type={show ? 'text' : 'password'} value={value} onChange={onChange}
      placeholder={placeholder} autoComplete={autoComplete} error={error} autoFocus
      right={
        <button type="button" className="eye-btn" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? <EyeSlash size={20} /> : <Eye size={20} />}
        </button>
      }
    />
  )
}
