import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { BackRow, EmailChip, Heading, PasswordInput } from './parts'
import { FieldError } from './Field'
import { useAuth } from '../context/auth'
import { MOCK_USERS } from '../data/mock'

export default function PasswordStep() {
  const navigate = useNavigate()
  const { draft, signIn } = useAuth()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const account = MOCK_USERS[draft.email]

  useEffect(() => { if (!draft.email) navigate('/login', { replace: true }) }, [draft.email, navigate])

  const submit = (e) => {
    e.preventDefault()
    if (!account || account.password !== password) return setError('Incorrect password. Please try again.')
    signIn({ email: draft.email, ...account })
    navigate('/bookings')
  }

  return (
    <AuthLayout strongBlur>
      <form className="auth-card padded" onSubmit={submit} noValidate>
        <BackRow to="/login" />
        <EmailChip email={draft.email} />
        <Heading title="Enter your password" sub="Welcome back! Enter your password to continue." />
        <div className="field-group">
          <label htmlFor="password" className="sr-only">Password</label>
          <PasswordInput id="password" value={password} error={error} placeholder="Enter your password"
            autoComplete="current-password" onChange={(e) => { setPassword(e.target.value); setError('') }} />
          <FieldError id="password-err">{error}</FieldError>
          <button type="button" className="link-right" onClick={() => navigate('/login/forgot')}>Forgot password?</button>
        </div>
        <button className="auth-btn" type="submit" disabled={!password}>Log In</button>
      </form>
    </AuthLayout>
  )
}
