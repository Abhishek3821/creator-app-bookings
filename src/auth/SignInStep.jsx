import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { DeviceMobile, Envelope } from '@phosphor-icons/react'
import AuthLayout from './AuthLayout'
import { FieldError, TextField } from './Field'
import { AppleLogo, BrandMark, GoogleLogo } from '../components/Logos'
import { useAuth } from '../context/auth'
import { MOCK_USERS } from '../data/mock'
import { EMAIL_RE } from './validation'

export default function SignInStep() {
  const navigate = useNavigate()
  const { draft, setDraft } = useAuth()
  const location = useLocation()
  const [mode, setMode] = useState(location.state?.mode ?? 'email')
  const [value, setValue] = useState(mode === 'email' ? draft.email : draft.phone)
  const [error, setError] = useState('')

  const switchMode = () => {
    setMode((m) => (m === 'email' ? 'phone' : 'email'))
    setValue(''); setError('')
  }

  const submit = (e) => {
    e.preventDefault()
    if (mode === 'email') {
      const email = value.trim().toLowerCase()
      if (!EMAIL_RE.test(email)) return setError('Please enter a valid email address.')
      const exists = !!MOCK_USERS[email]
      setDraft({ email })
      navigate(exists ? '/login/password' : '/login/create-password')
    } else {
      const digits = value.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
      if (!/^[6-9]\d{9}$/.test(digits)) return setError('Please enter a valid 10-digit mobile number.')
      setDraft({ phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` })
      navigate('/login/verify')
    }
  }

  const social = (provider) => {
    setDraft({ email: `${provider}.user@example.com` })
    navigate('/login/profile')
  }

  const isEmail = mode === 'email'
  return (
    <AuthLayout>
      <form className="auth-card" onSubmit={submit} noValidate>
        <div className="auth-section top">
          <BrandMark size={72} />
          <div className="auth-heading center">
            <h1>Welcome to Creators.app</h1>
            <p>Please sign in or sign up below.</p>
          </div>
          <div className="field-group">
            <div className="label-row">
              <label htmlFor="identifier">{isEmail ? 'Email' : 'Mobile number'}</label>
              <button type="button" className="mode-toggle" onClick={switchMode}>
                {isEmail ? <DeviceMobile size={16} /> : <Envelope size={16} />}
                {isEmail ? 'Use Mobile Number' : 'Use Email'}
              </button>
            </div>
            <TextField
              id="identifier"
              type={isEmail ? 'email' : 'tel'}
              inputMode={isEmail ? 'email' : 'tel'}
              autoComplete={isEmail ? 'email' : 'tel'}
              placeholder={isEmail ? 'you@email.com' : '+91 00000 00000'}
              value={value}
              error={error}
              autoFocus
              onChange={(e) => { setValue(e.target.value); setError('') }}
            />
            <FieldError id="identifier-err">{error}</FieldError>
          </div>
          <button className="auth-btn" type="submit" disabled={!value.trim()}>
            {isEmail ? 'Continue with Email' : 'Send Code'}
          </button>
        </div>
        {isEmail && (
          <>
            <hr className="auth-divider" />
            <div className="auth-section bottom">
              <button type="button" className="social-btn" onClick={() => social('google')}>
                <GoogleLogo /> Sign in with Google
              </button>
              <button type="button" className="social-btn" onClick={() => social('apple')}>
                <AppleLogo /> Sign in with Apple
              </button>
            </div>
          </>
        )}
      </form>
    </AuthLayout>
  )
}
