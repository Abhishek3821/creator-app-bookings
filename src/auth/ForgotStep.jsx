import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { BackRow, EmailChip, Heading } from './parts'
import { useAuth } from '../context/auth'

export default function ForgotStep() {
  const navigate = useNavigate()
  const { draft } = useAuth()
  useEffect(() => { if (!draft.email) navigate('/login', { replace: true }) }, [draft.email, navigate])
  return (
    <AuthLayout strongBlur>
      <form className="auth-card padded" onSubmit={(e) => { e.preventDefault(); navigate('/login/check-inbox') }}>
        <BackRow to="/login/password" />
        <EmailChip email={draft.email} />
        <Heading title="Reset your password" sub="We'll send a reset link to the email above." />
        <button className="auth-btn" type="submit">Send Reset Link</button>
      </form>
    </AuthLayout>
  )
}
