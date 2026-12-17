import { CalendarBlank, CaretRight, Check, Clock } from '@phosphor-icons/react'
import { Avatar, CallTypeIcon } from './shared'
import { formatINR } from '../data/mock'

export default function RequestCard({ req, selected, onView, onDecline, onAccept }) {
  return (
    <article className={`card req-card ${selected ? 'selected' : ''}`}>
      <div className="req-top">
        <div className="req-who">
          <div className="req-name-row">
            <Avatar name={req.name} />
            <h3>{req.name}</h3>
            <span className="req-type"><CallTypeIcon type={req.type} size={13} /> {req.type} · {req.duration} min</span>
          </div>
          <p className="req-handle">{req.handle} · {req.history}</p>
        </div>
        <div className="req-price">
          <strong>{req.price ? formatINR(req.price) : 'Brand call'}</strong>
          <span className="chip-warn"><Clock size={11} /> Respond in {req.respondIn}</span>
        </div>
      </div>
      <p className="req-when"><CalendarBlank size={14} /> {req.date} · {req.time}</p>
      {req.conflict && <p className="req-conflict"><Clock size={11} /> {req.conflict}</p>}
      {req.message && <p className="req-quote">“{req.message}”</p>}
      <div className="req-actions">
        <button className="link-btn" onClick={onView}>View details <CaretRight size={12} /></button>
        <span className="spacer" />
        <button className="btn btn-light btn-sm" onClick={onDecline}>Decline</button>
        <button className="btn btn-dark btn-sm" onClick={onAccept}><Check size={14} /> Accept</button>
      </div>
    </article>
  )
}
