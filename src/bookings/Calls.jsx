import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowUpRight, Broadcast, CalendarBlank, CaretRight, Clock, Copy, DotsThree, Handshake,
  LinkSimple, Phone, Sparkle, TrendUp, VideoCamera,
} from '@phosphor-icons/react'
import RequestCard from './RequestCard'
import DetailsPanel from './DetailsPanel'
import DeclineModal from './DeclineModal'
import { Avatar, CallTypeIcon } from './shared'
import { useBookings } from '../context/BookingsContext'
import { formatINR } from '../data/mock'

const STATS = [
  { label: 'Total live streams', icon: Broadcast },
  { label: 'Total video calls', icon: VideoCamera },
  { label: 'Total audio calls', icon: Phone },
  { label: 'Total bookings', icon: CalendarBlank },
]

// C1 / C36 / C23 · Calls landing with requests, upcoming calls and the side column
export default function Calls() {
  const navigate = useNavigate()
  const { requests, upcoming, acceptRequest, declineRequest, cancelCall, showToast } = useBookings()
  const [audience, setAudience] = useState('fans')
  const [viewing, setViewing] = useState(null)
  const [declining, setDeclining] = useState(null)
  const [showPast, setShowPast] = useState(false)

  const list = requests.filter((r) => r.audience === audience)
  const nextCall = upcoming.find((c) => c.today) || upcoming[0]

  const copyLink = () => {
    navigator.clipboard?.writeText('https://creator.link/aisha').catch(() => {})
    showToast({ title: 'Link copied', sub: 'creator.link/aisha' })
  }

  return (
    <div className="page calls-page">
      <header className="calls-header">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-sub">Manage 1:1 call requests from fans and brands, and your upcoming calls.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-light btn-md" onClick={() => navigate('/bookings/availability')}>
            <CalendarBlank size={16} /> Manage availability &amp; Pricing
          </button>
          <button className="btn btn-dark btn-md brand-call-btn" onClick={() => showToast({ title: 'Brand call', sub: 'Pick a brand from Brands & Work to schedule a call.' })}>
            <Handshake size={16} /> Schedule a brand call
          </button>
        </div>
      </header>

      <section className="stats-row" aria-label="Call stats">
        {STATS.map(({ label, icon: Icon }) => (
          <div key={label} className="stat-card">
            <div className="stat-inner">
              <p className="stat-label"><span className="stat-icon"><Icon size={12} /></span>{label}</p>
              <p className="stat-value">1,000</p>
            </div>
            <p className="stat-trend"><TrendUp size={14} /> <strong>+12</strong> from last week</p>
          </div>
        ))}
      </section>
      <hr className="calls-rule" />

      <div className="calls-body">
        <div className="calls-main">
          <div className="toggle-row">
            <div className="seg" role="tablist" aria-label="Who booked">
              {['brands', 'fans'].map((a) => (
                <button key={a} role="tab" aria-selected={audience === a} className={audience === a ? 'on' : ''} onClick={() => setAudience(a)}>
                  {a === 'brands' ? 'Brands' : 'Fans'}
                </button>
              ))}
            </div>
            <span className="spacer" />
            <button className="link-btn" onClick={() => setShowPast((s) => !s)}>
              {showPast ? 'Current calls' : 'Past calls'} <CaretRight size={12} />
            </button>
          </div>

          {showPast ? (
            <div className="card empty-card">
              <p className="empty-title">No past calls yet</p>
              <p className="empty-sub">Calls you finish will show up here with their notes and earnings.</p>
            </div>
          ) : (
            <>
              <section className="calls-section">
                <div className="section-head">
                  <h2>NEEDS YOUR RESPONSE</h2>
                  <span className="count">{list.length}</span>
                  <span className="spacer" />
                  <span className="section-note">Unanswered requests expire after 48h, or 2h before the call</span>
                </div>
                {list.length === 0 && (
                  <div className="card empty-card">
                    <p className="empty-title">You're all caught up</p>
                    <p className="empty-sub">New requests from {audience} will show up here.</p>
                  </div>
                )}
                {list.map((r) => (
                  <RequestCard
                    key={r.id} req={r} selected={viewing?.id === r.id || declining?.id === r.id}
                    onView={() => setViewing(r)} onDecline={() => setDeclining(r)} onAccept={() => acceptRequest(r.id)}
                  />
                ))}
              </section>

              <section className="calls-section">
                <div className="section-head">
                  <h2>UPCOMING</h2>
                  <span className="count">{upcoming.length}</span>
                </div>
                <div className="card upcoming-list">
                  {upcoming.length === 0 && <p className="empty-sub pad">No calls booked yet.</p>}
                  {upcoming.map((c) => <UpcomingRow key={c.id} call={c} onCancel={() => cancelCall(c.id)} />)}
                </div>
              </section>
            </>
          )}
        </div>

        <aside className="calls-side">
          {nextCall && (
            <div className="next-call">
              <div className="nc-top">
                <span className="nc-chip">Next call</span>
                {nextCall.startsIn && <span className="nc-in">in {nextCall.startsIn}</span>}
              </div>
              <div className="nc-who">
                <Avatar name={nextCall.name} size={40} dark />
                <div>
                  <p className="nc-name">{nextCall.name}</p>
                  <p className="nc-meta">{nextCall.today ? 'Today' : `${nextCall.day[0]}${nextCall.day.slice(1).toLowerCase()} ${nextCall.date}`} · {nextCall.start ?? nextCall.time} · {nextCall.type} · {nextCall.duration} min</p>
                </div>
              </div>
              <button className="nc-join" disabled>{nextCall.opensAt ? `Opens at ${nextCall.opensAt}` : 'Opens 10 min before'}</button>
              <p className="nc-help">You can join 10 minutes before the call.</p>
            </div>
          )}

          <button className="ai-banner" onClick={() => showToast({ title: 'AI agent', sub: 'Summaries of brand chats will open here.' })}>
            <Sparkle size={16} />
            <span>Your AI agent spoke with 2 brands — Zomato and Lenskart</span>
            <span className="ai-view">View all <CaretRight size={12} /></span>
          </button>

          <div className="card link-card">
            <p className="lc-title">Your booking link</p>
            <p className="lc-sub">One link for everyone — bio, stories, emails, media kit. Fans and brands book from the same hours and tell us who they are when booking.</p>
            <div className="lc-row">
              <LinkSimple size={14} />
              <span>creator.link/aisha</span>
              <button className="lc-copy" onClick={copyLink}><Copy size={12} /> Copy</button>
            </div>
            <a className="link-btn" href="#" onClick={(e) => e.preventDefault()}>Preview booking page <ArrowUpRight size={12} /></a>
          </div>

        </aside>
      </div>

      {viewing && (
        <DetailsPanel
          req={viewing} onClose={() => setViewing(null)}
          onDecline={() => { setDeclining(viewing); setViewing(null) }}
          onAccept={() => { acceptRequest(viewing.id); setViewing(null) }}
        />
      )}
      {declining && (
        <DeclineModal req={declining} onClose={() => setDeclining(null)}
          onConfirm={() => { declineRequest(declining.id); setDeclining(null) }} />
      )}
    </div>
  )
}

function UpcomingRow({ call, onCancel }) {
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState(false)
  const ref = useRef()
  useEffect(() => {
    if (!menu) return
    const close = (e) => !ref.current?.contains(e.target) && setMenu(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menu])

  return (
    <div className="up-row">
      <div className={`date-box ${call.today ? 'today' : ''}`}>
        <span>{call.day}</span><strong>{call.date}</strong>
      </div>
      <Avatar name={call.name} size={24} />
      <div className="up-info">
        <p className="up-name">{call.name}</p>
        <p className="up-meta"><CallTypeIcon type={call.type} size={13} /> {call.time} · {call.type} · {call.duration} min · {formatINR(call.price)}</p>
        {open && <p className="up-details">Join link opens 10 minutes before the call. You'll get a reminder 1 hour before.</p>}
      </div>
      {call.startsIn
        ? <span className="starts-in"><Clock size={13} /> Starts in {call.startsIn}</span>
        : <button className="btn btn-light btn-sm" onClick={() => setOpen((o) => !o)}>{open ? 'Hide' : 'Details'}</button>}
      <div className="more-wrap" ref={ref}>
        <button className="icon-btn more" onClick={() => setMenu((m) => !m)} aria-label={`More options for ${call.name}`} aria-expanded={menu}>
          <DotsThree size={18} weight="bold" />
        </button>
        {menu && (
          <div className="menu" role="menu">
            <button role="menuitem" onClick={() => setMenu(false)}>Reschedule</button>
            <button role="menuitem" className="danger" onClick={() => { setMenu(false); onCancel() }}>Cancel call</button>
          </div>
        )}
      </div>
    </div>
  )
}
