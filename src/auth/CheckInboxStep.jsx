import { useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { BackRow, Heading } from './parts'
import { useAuth } from '../context/auth'

export default function CheckInboxStep() {
  const navigate = useNavigate()
  const { draft } = useAuth()
  return (
    <AuthLayout strongBlur>
      <div className="auth-card padded">
        <BackRow to="/login/forgot" />
        <Heading title="Check your inbox" sub={`We've sent a password reset link to ${draft.email || 'aanya@example.com'}.`} />
        <button className="auth-btn" type="button" onClick={() => navigate('/login/password')}>Back to Log In</button>
        <p className="resend center">
          Didn't get it? <button type="button" onClick={() => navigate('/login/forgot')}>Resend link</button>
        </p>
      </div>
    </AuthLayout>
  )
}
