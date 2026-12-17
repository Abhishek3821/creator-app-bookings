import { useEffect } from 'react'
import { CalendarBlank, Clock, VideoCamera, Wallet, X } from '@phosphor-icons/react'
import { Avatar, CallTypeIcon } from './shared'
import { formatINR } from '../data/mock'

// C23 · "View details" side panel for a request
export default function DetailsPanel({ req, onClose, onDecline, onAccept }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="scrim light" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="side-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title">
        <div className="panel-head">
          <Avatar name={req.name} size={52} />
          <div className="panel-who">
            <h2 id="panel-title">{req.name}</h2>
            <p>{req.handle} · {req.since}</p>
            <div className="panel-chips">
              <span className="chip-grey">{req.history}</span>
              <span className="chip-warn"><Clock size={11} /> Respond in {req.respondIn}</span>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        <hr className="panel-divider" />
        <div className="panel-rows">
          <DetailRow icon={req.type === 'Video' ? <VideoCamera size={16} /> : <CallTypeIcon type={req.type} size={16} />}
            label="Call" value={`${req.type === 'Video' ? 'Video' : 'Voice'} call · ${req.duration} min`} />
          <DetailRow icon={<CalendarBlank size={16} />} label="When" value={`${req.date} · ${req.time} IST`}
            note={req.conflict ? '1 other request for this time — the first one you accept gets the slot' : null} />
          <DetailRow icon={<Wallet size={16} />} label="Payment"
            value={req.price ? `${formatINR(req.price)} paid` : 'Brand collab · fee to be agreed'}
            note={req.price ? `Held safely until you accept. Refunded to ${req.first} automatically if you decline.` : 'Your AI agent shared your rate card before this request.'} />
        </div>
        <div className="panel-message">
          <p className="pm-label">Message from {req.first}</p>
          <p className="pm-text">“{req.fullMessage}”</p>
        </div>
        <div className="panel-footer">
          <button className="btn btn-md btn-outline-danger" onClick={onDecline}>Decline</button>
          <button className="btn btn-md btn-dark" onClick={onAccept}>Accept</button>
        </div>
      </aside>
    </div>
  )
}

function DetailRow({ icon, label, value, note }) {
  return (
    <div className="detail-row">
      <span className="detail-icon">{icon}</span>
      <div>
        <p className="detail-label">{label}</p>
        <p className="detail-value">{value}</p>
        {note && <p className="detail-note">{note}</p>}
      </div>
    </div>
  )
}
