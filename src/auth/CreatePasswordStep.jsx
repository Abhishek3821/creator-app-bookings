import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { BackRow, EmailChip, Heading, PasswordInput } from './parts'
import { FieldError } from './Field'
import { useAuth } from '../context/auth'
import { STRONG_RE } from './validation'

export default function CreatePasswordStep() {
  const navigate = useNavigate()
  const { draft } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => { if (!draft.email) navigate('/login', { replace: true }) }, [draft.email, navigate])

  const submit = (e) => {
    e.preventDefault()
    if (!STRONG_RE.test(password)) return setError(true)
    navigate('/login/profile')
  }

  return (
    <AuthLayout strongBlur>
      <form className="auth-card padded" onSubmit={submit} noValidate>
        <BackRow to="/login" />
        <EmailChip email={draft.email} />
        <Heading title="Create a password" sub="You're creating a new Creators.app account." />
        <div className="field-group">
          <label htmlFor="new-password" className="sr-only">New password</label>
          <PasswordInput id="new-password" value={password} error={error} placeholder="Create a password"
            autoComplete="new-password" onChange={(e) => { setPassword(e.target.value); setError(false) }} />
          {error
            ? <FieldError id="new-password-err">Use 8+ characters with a mix of letters, numbers & symbols.</FieldError>
            : <p className="helper">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>}
        </div>
        <button className="auth-btn" type="submit" disabled={!password}>Create Account</button>
      </form>
    </AuthLayout>
  )
}
