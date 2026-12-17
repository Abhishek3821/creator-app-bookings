import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, DeviceMobile, Envelope, Eye, EyeSlash, Plus, User } from '@phosphor-icons/react'
import AuthLayout from './AuthLayout'
import { FieldError, TextField } from './Field'
import { AppleLogo, BrandMark, GoogleLogo } from '../components/Logos'
import { useAuth } from '../context/AuthContext'
import { MOCK_OTP, MOCK_USERS, TAKEN_USERNAMES } from '../data/mock'
import './Auth.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const STRONG_RE = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

function BackRow({ to }) {
  const navigate = useNavigate()
  return (
    <button type="button" className="back-btn" onClick={() => navigate(to)} aria-label="Go back">
      <ArrowLeft size={16} />
    </button>
  )
}

function EmailChip({ email }) {
  const navigate = useNavigate()
  return (
    <div className="email-chip">
      <span>{email}</span>
      <button type="button" onClick={() => navigate('/login')}>Edit</button>
    </div>
  )
}

function Heading({ title, sub }) {
  return (
    <div className="auth-heading">
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
  )
}

/* 3a · Email or mobile number */
export function SignInStep() {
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
      setDraft({ email, isNew: !exists })
      navigate(exists ? '/login/password' : '/login/create-password')
    } else {
      const digits = value.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
      if (!/^[6-9]\d{9}$/.test(digits)) return setError('Please enter a valid 10-digit mobile number.')
      setDraft({ phone: `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`, isNew: true })
      navigate('/login/verify')
    }
  }

  const social = (provider) => {
    // Mock social sign-in: treat it as a new account that still needs a profile
    setDraft({ email: `${provider}.user@example.com`, isNew: true })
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

function PasswordInput({ id, value, onChange, error, placeholder, autoComplete }) {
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

/* 3b · Existing user enters password */
export function PasswordStep() {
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

/* 3c · New user creates a password */
export function CreatePasswordStep() {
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

/* 3e · Six-digit code sent to the phone */
export function VerifyStep() {
  const navigate = useNavigate()
  const { draft } = useAuth()
  const [digits, setDigits] = useState(Array(6).fill(''))
  const [error, setError] = useState(false)
  const [seconds, setSeconds] = useState(30)
  const refs = useRef([])

  useEffect(() => { if (!draft.phone) navigate('/login', { replace: true, state: { mode: 'phone' } }) }, [draft.phone, navigate])
  useEffect(() => {
    if (seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds])

  const setAt = (i, v) => {
    setError(false)
    setDigits((d) => { const c = [...d]; c[i] = v; return c })
  }
  const onChange = (i, e) => {
    let v = e.target.value.replace(/\D/g, '')
    if (!v) return setAt(i, '')
    // Typing into a box that already has a digit replaces it
    if (v.length === 2 && digits[i]) v = v[0] === digits[i] ? v[1] : v[0]
    if (v.length > 1) return fill(v, i)
    setAt(i, v)
    if (i < 5) refs.current[i + 1]?.focus()
  }
  const fill = (text, from = 0) => {
    const chars = text.replace(/\D/g, '').slice(0, 6 - from).split('')
    setError(false)
    setDigits((d) => { const c = [...d]; chars.forEach((ch, k) => { c[from + k] = ch }); return c })
    refs.current[Math.min(from + chars.length, 5)]?.focus()
  }
  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus()
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus()
    if (e.key === 'ArrowRight' && i < 5) refs.current[i + 1]?.focus()
  }
  const code = digits.join('')
  const submit = (e) => {
    e.preventDefault()
    if (code !== MOCK_OTP) return setError(true)
    navigate('/login/profile')
  }

  return (
    <AuthLayout strongBlur>
      <form className="auth-card padded" onSubmit={submit} noValidate>
        <BackRow to="/login" />
        <Heading title="Enter verification code" sub={`We sent a 6-digit code to ${draft.phone || '+91 98765 43210'}.`} />
        <div className="field-group">
          <div className={`otp ${error ? 'has-error' : ''}`} role="group" aria-label="Verification code">
            {digits.map((d, i) => (
              <input
                key={i} ref={(el) => (refs.current[i] = el)} value={d} maxLength={6}
                inputMode="numeric" autoComplete={i === 0 ? 'one-time-code' : 'off'} autoFocus={i === 0}
                aria-label={`Digit ${i + 1}`} aria-invalid={error}
                onFocus={(e) => e.target.select()} onChange={(e) => onChange(i, e)} onKeyDown={(e) => onKeyDown(i, e)}
                onPaste={(e) => { e.preventDefault(); fill(e.clipboardData.getData('text'), i) }}
              />
            ))}
          </div>
          <FieldError id="otp-err">{error && "That code didn't match. Try again."}</FieldError>
          <p className="resend">
            Didn't get a code?{' '}
            {seconds > 0
              ? <span>Resend in 00:{String(seconds).padStart(2, '0')}</span>
              : <button type="button" onClick={() => { setSeconds(30); setDigits(Array(6).fill('')); setError(false) }}>Resend code</button>}
          </p>
        </div>
        <button className="auth-btn" type="submit" disabled={code.length < 6}>Verify</button>
      </form>
    </AuthLayout>
  )
}

/* Recovery 1 · Request a reset link */
export function ForgotStep() {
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

/* Recovery 2 · Check inbox */
export function CheckInboxStep() {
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

/* 3f · Complete profile */
export function ProfileStep() {
  const navigate = useNavigate()
  const { draft, signIn } = useAuth()
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '' })
  const [photo, setPhoto] = useState(null)
  const [error, setError] = useState('')
  const fileRef = useRef()

  const update = (k) => (e) => {
    let v = e.target.value
    if (k === 'username') v = v.toLowerCase().replace(/[^a-z0-9._]/g, '')
    setForm((f) => ({ ...f, [k]: v }))
    if (k === 'username') setError('')
  }
  const ready = form.firstName.trim() && form.lastName.trim() && form.username.length >= 3

  const submit = (e) => {
    e.preventDefault()
    if (TAKEN_USERNAMES.includes(form.username)) return setError('This username is already taken. Try another one.')
    signIn({ email: draft.email, phone: draft.phone, ...form, photo })
    navigate('/bookings')
  }

  return (
    <AuthLayout strongBlur>
      <form className="profile-card" onSubmit={submit} noValidate>
        <div className="profile-head">
          <h1>Complete your profile</h1>
          <p>This is how fans will see you.</p>
        </div>
        <button type="button" className="avatar-picker" onClick={() => fileRef.current.click()} aria-label="Upload a profile photo">
          {photo ? <img src={photo} alt="" /> : <User size={40} color="#8a8a8a" />}
          <span className="avatar-plus"><Plus size={12} weight="bold" /></span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden
          onChange={(e) => e.target.files[0] && setPhoto(URL.createObjectURL(e.target.files[0]))} />
        <div className="profile-fields">
          <div className="name-row">
            <div className="pf">
              <label htmlFor="first">First Name</label>
              <TextField id="first" placeholder="First name" value={form.firstName} onChange={update('firstName')} autoComplete="given-name" />
            </div>
            <div className="pf">
              <label htmlFor="last">Last Name</label>
              <TextField id="last" placeholder="Last name" value={form.lastName} onChange={update('lastName')} autoComplete="family-name" />
            </div>
          </div>
          <div className="pf">
            <label htmlFor="username">Username</label>
            <TextField id="username" placeholder="Choose a username" value={form.username} onChange={update('username')} error={error} autoComplete="username" />
            {error
              ? <FieldError id="username-err">{error}</FieldError>
              : <p className="helper">creators.app/{form.username || 'username'}</p>}
          </div>
        </div>
        <button className="auth-btn" type="submit" disabled={!ready}>Continue</button>
      </form>
    </AuthLayout>
  )
}
