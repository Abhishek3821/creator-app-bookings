import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout'
import { BackRow, Heading } from './parts'
import { FieldError } from './Field'
import { useAuth } from '../context/auth'
import { MOCK_OTP } from '../data/mock'

export default function VerifyStep() {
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
