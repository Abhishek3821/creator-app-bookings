import { useEffect, useState } from 'react'
import { useBlocker, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, CaretDown, Globe, Shield, X } from '@phosphor-icons/react'
import HoursRow from './HoursRow'
import UnavailableModal from './UnavailableModal'
import { rangeLabel } from '../data/dates'
import Modal from '../components/Modal'
import { useBookings } from '../context/BookingsContext'
import { DAYS, INITIAL_RULES, RULE_OPTIONS } from '../data/mock'

const TIMEZONES = ['Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Europe/London (GMT)', 'America/New_York (EST)']
const RULES = [
  { key: 'breakBetween', label: 'Break between calls' },
  { key: 'notice', label: 'Notice before a booking' },
  { key: 'bookUpTo', label: 'Book up to' },
]

// C5 · Availability: weekly hours, unavailable days, booking rules
export default function Availability() {
  const navigate = useNavigate()
  const store = useBookings()
  const [hours, setHours] = useState(store.hours)
  const [rules, setRules] = useState(store.rules)
  const [unavailable, setUnavailable] = useState(store.unavailable)
  const [tz, setTz] = useState(TIMEZONES[0])
  const [saving, setSaving] = useState(false)
  const [addingDays, setAddingDays] = useState(false)

  const dirty = JSON.stringify([hours, rules, unavailable]) !== JSON.stringify([store.hours, store.rules, store.unavailable])
  // C41 · ask before leaving with unsaved changes
  const blocker = useBlocker(({ currentLocation, nextLocation }) => dirty && !saving && currentLocation.pathname !== nextLocation.pathname)

  useEffect(() => {
    const warn = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const save = () => new Promise((resolve) => {
    setSaving(true)
    // Fake network delay so the "Saving…" state (C40) is visible
    setTimeout(() => {
      store.setHours(hours); store.setRules(rules); store.setUnavailable(unavailable)
      const first = !store.setupDone
      store.setSetupDone(true)
      setSaving(false)
      store.showToast({ title: 'Changes saved', sub: 'Your booking page is updated' })
      resolve(first)
    }, 700)
  })

  const copyLink = () => {
    navigator.clipboard?.writeText('https://creator.link/aisha').catch(() => {})
    store.showToast({ title: 'Link copied', sub: 'creator.link/aisha' })
  }

  return (
    <div className="page avail-page">
      <button className="back-link" onClick={() => navigate('/bookings')}><ArrowLeft size={14} /> Bookings</button>

      <header className="avail-header">
        <div>
          <h1 className="page-title">Availability</h1>
          <p className="page-sub">Set when people can book you, and what your calls cost.</p>
        </div>
        <div className="header-actions">
          <label className="tz-select">
            <Globe size={16} />
            <select value={tz} onChange={(e) => setTz(e.target.value)} aria-label="Time zone">
              {TIMEZONES.map((t) => <option key={t}>{t}</option>)}
            </select>
            <CaretDown size={12} />
          </label>
          <button className="btn btn-dark btn-md save-btn" disabled={!dirty || saving} onClick={save}>
            {saving ? 'Saving…' : 'Save availability'}
          </button>
        </div>
      </header>

      <div className="avail-body">
        <section className="card weekly">
          <div className="weekly-head">
            <h2>Weekly hours</h2>
            <p>Set when you're free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent's hours while it's on.</p>
          </div>
          <div className="day-list">
            {DAYS.map((d) => <HoursRow key={d} day={d} hours={hours} setHours={setHours} />)}
          </div>
          <p className="approval-note">
            <Shield size={16} />
            <span>Changes to your hours only apply to new bookings — calls already booked won't change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.</span>
          </p>
        </section>

        <aside className="avail-side">
          <section className="card side-card">
            <h2>Unavailable days</h2>
            <p className="sc-sub">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
            {unavailable.map((u) => {
              const r = rangeLabel(u.start, u.end)
              return (
                <div key={u.id} className="override">
                  <div className="ov-date"><span>{r.mon}</span><strong>{r.days}</strong></div>
                  <div className="ov-text">
                    <p className="ov-title">{u.note || 'Unavailable'}</p>
                    <p className="ov-sub">Unavailable all day</p>
                  </div>
                  <button className="icon-btn sm" onClick={() => setUnavailable((list) => list.filter((x) => x.id !== u.id))} aria-label={`Remove ${u.note || 'unavailable days'}`}>
                    <X size={14} />
                  </button>
                </div>
              )
            })}
            <button className="btn btn-light btn-sm full" onClick={() => setAddingDays(true)}>Add unavailable days</button>
          </section>

          <section className="card side-card">
            <h2>Booking rules</h2>
            <p className="sc-sub">Recommended settings — most creators keep these.</p>
            <div className="rules">
              {RULES.map(({ key, label }) => (
                <div key={key} className="rule-row">
                  <label htmlFor={key}>{label}</label>
                  <span className="rule-select">
                    <select id={key} value={rules[key]} onChange={(e) => setRules((r) => ({ ...r, [key]: e.target.value }))}>
                      {RULE_OPTIONS[key].map((o) => <option key={o}>{o}</option>)}
                    </select>
                    <CaretDown size={12} />
                  </span>
                </div>
              ))}
            </div>
            <button className="reset-link" onClick={() => setRules(INITIAL_RULES)}>Reset to recommended</button>
          </section>

          <section className="card side-card">
            <h2>Barter collaborations</h2>
            <p className="sc-sub">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
            <p className="barter-status"><span className="dot" /> Available to you — under 10,000 Instagram followers</p>
            <p className="sc-sub">AI never takes a barter call, even if your AI agent is on. You'll handle those yourself.</p>
          </section>
        </aside>
      </div>

      <div className="booking-pill">
        <Globe size={16} />
        <div className="bp-text">
          <span>Your booking page</span>
          <strong>creator.link/aisha</strong>
        </div>
        <button className="bp-copy" onClick={copyLink}>Copy</button>
        <a className="bp-open" href="#" onClick={(e) => e.preventDefault()}><ArrowUpRight size={12} /> Open</a>
      </div>

      {addingDays && (
        <UnavailableModal
          existing={unavailable} onClose={() => setAddingDays(false)}
          onAdd={(u) => { setUnavailable((list) => [...list, u].sort((a, b) => a.start.localeCompare(b.start))); setAddingDays(false) }}
        />
      )}

      {blocker.state === 'blocked' && (
        <Modal onClose={() => blocker.reset()} labelledBy="leave-title" width={460}>
          <div className="modal-head">
            <div>
              <h2 id="leave-title">Save your changes?</h2>
              <p>You changed your availability. If you leave now, your changes won't be saved.</p>
            </div>
          </div>
          <div className="modal-footer split">
            <button className="btn btn-light btn-md" onClick={() => blocker.proceed()}>Discard</button>
            <span className="spacer" />
            <button className="btn btn-light btn-md" onClick={() => blocker.reset()}>Keep editing</button>
            <button className="btn btn-dark btn-md" onClick={async () => { await save(); blocker.proceed() }}>Save changes</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
