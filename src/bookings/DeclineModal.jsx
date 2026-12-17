import { useState } from 'react'
import { Check, Wallet, X } from '@phosphor-icons/react'
import Modal from '../components/Modal'
import { formatINR } from '../data/mock'

const REASONS = ["I'm not available then", 'Not something I offer', 'Fully booked this week', 'Other']

// C36 · Decline a request
export default function DeclineModal({ req, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const first = req.first

  return (
    <Modal onClose={onClose} labelledBy="decline-title">
      <div className="modal-head">
        <div>
          <h2 id="decline-title">Decline {first}’s request?</h2>
          <p>{req.date.replace(/^(\w+),/, '$1,')} · {req.start} · {req.type} · {req.duration} min{req.price ? ` · ${formatINR(req.price)}` : ''}</p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
      </div>

      <fieldset className="reason-group">
        <legend>Reason</legend>
        <div className="chips">
          {REASONS.map((r) => (
            <button key={r} type="button" className={`reason-chip ${reason === r ? 'on' : ''}`} aria-pressed={reason === r} onClick={() => setReason(r)}>{r}</button>
          ))}
        </div>
      </fieldset>

      <div className="msg-field">
        <label htmlFor="decline-msg">Message for {first} <span>(optional)</span></label>
        <p className="msg-help">{first} will see this. A short note on why helps.</p>
        <div className="textarea-wrap">
          <textarea id="decline-msg" rows={2} maxLength={300} value={message} onChange={(e) => setMessage(e.target.value)}
            placeholder={`e.g. “So sorry ${first}, I’m travelling that day — would love to chat another time!”`} />
          <span className="counter">{message.length} / 300</span>
        </div>
      </div>

      <label className="check-row">
        <input type="checkbox" checked={sendLink} onChange={(e) => setSendLink(e.target.checked)} />
        <span className="checkbox" aria-hidden="true">{sendLink && <Check size={12} weight="bold" />}</span>
        <span>
          <span className="check-title">Send my booking link so {first} can pick another time</span>
          <span className="check-sub">They'll see your open times for the next 30 days.</span>
        </span>
      </label>

      {req.price > 0 && (
        <p className="info-box"><Wallet size={16} /> {first} gets {req.pronoun ? req.pronoun + ' ' : ''}{formatINR(req.price)} back automatically. The slot opens up for others.</p>
      )}

      <div className="modal-footer">
        <button className="btn btn-light btn-md" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger btn-md" onClick={() => onConfirm({ reason, message, sendLink })}>Decline request</button>
      </div>
    </Modal>
  )
}
