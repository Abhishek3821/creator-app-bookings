import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, User } from '@phosphor-icons/react'
import AuthLayout from './AuthLayout'
import { FieldError, TextField } from './Field'
import { useAuth } from '../context/auth'
import { TAKEN_USERNAMES } from '../data/mock'
import { readPhoto } from './photo'

export default function ProfileStep() {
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
          {photo ? <img src={photo} alt="" /> : <User size={40} />}
          <span className="avatar-plus"><Plus size={12} weight="bold" /></span>
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden
          onChange={(e) => e.target.files[0] && readPhoto(e.target.files[0]).then(setPhoto, () => {})} />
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
