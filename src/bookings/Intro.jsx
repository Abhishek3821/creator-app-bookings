import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, CalendarBlank, Handshake } from '@phosphor-icons/react'

// C0 · Bookings intro, shown until weekly hours are saved for the first time
export default function Intro() {
  const navigate = useNavigate()
  const setup = () => navigate('/bookings/availability')

  return (
    <div className="page intro-page">
      <header>
        <h1 className="intro-title">Bookings</h1>
        <p className="page-sub">Get booked for 1:1 calls by fans and brands.</p>
      </header>

      <section className="intro-hero">
        <div className="hero-copy">
          <p className="hero-eyebrow">BOOKINGS · 1:1 CALLS</p>
          <h2>Get paid for your time,<br />and let brands come to you</h2>
          <p className="hero-body">
            Fans book paid video or voice calls with you. Brands book calls to talk collabs.
            You set the hours and prices — and approve every request.
          </p>
          <button className="hero-cta" onClick={setup}>Set up bookings <ArrowUpRight size={16} /></button>
          <p className="hero-note">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="ring r1" /><span className="ring r2" /><span className="ring r3" />
          <div className="hero-req">
            <div className="hero-req-top">
              <span className="mini-avatar">P</span>
              <div>
                <p className="hero-req-name">Priya Sharma</p>
                <p className="hero-req-meta">Video · 30 min · Thu 4:00 PM</p>
              </div>
              <span className="hero-req-price">₹1,500</span>
            </div>
            <div className="hero-req-actions">
              <span className="hr-btn light">Decline</span>
              <span className="hr-btn dark">Accept</span>
            </div>
          </div>
          <span className="hero-tag"><Handshake size={12} /> Nike wants a collab call</span>
        </div>
      </section>

      <section className="getting-started">
        <div className="gs-head">
          <p>GET STARTED · 2 STEPS + 2 s OPTIONAL</p>
          <div className="gs-progress">
            <span className="bar" /><span className="bar" />
            <span>0 of 2 done</span>
          </div>
        </div>
        <div className="gs-steps">
          <div className="gs-step">
            <span className="gs-num">1</span>
            <h3>Set your hours &amp; prices</h3>
            <p>Pick when people can book you and what each call costs — all on one page.</p>
            <button className="btn btn-dark btn-sm gs-btn" onClick={setup}>
              <CalendarBlank size={14} /> Set hours &amp; prices
            </button>
          </div>
          <div className="gs-step">
            <span className="gs-num">2</span>
            <h3>Let AI take brand calls <span className="chip-optional">Optional</span></h3>
            <p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
