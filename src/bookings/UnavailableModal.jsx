import { useMemo, useState } from 'react'
import { CalendarBlank, CaretLeft, CaretRight, Warning, X } from '@phosphor-icons/react'
import Modal from '../components/Modal'
import { BOOKED_CALLS } from '../data/mock'
import { MOCK_TODAY, MONTHS, WEEKDAYS, daysBetween, fmt, iso, parse, rangeLabel } from '../data/dates'

export default function UnavailableModal({ existing, onClose, onAdd }) {
  const [view, setView] = useState({ y: 2026, m: 9 })
  const [range, setRange] = useState({ start: null, end: null })
  const [note, setNote] = useState('')

  const blocked = (d) => existing.find((u) => d >= u.start && d <= u.end)
  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1)
    const lead = (first.getDay() + 6) % 7
    const count = new Date(view.y, view.m + 1, 0).getDate()
    return [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)]
  }, [view])

  const pick = (d) => {
    if (!range.start || range.end) return setRange({ start: d, end: null })
    if (d < range.start) return setRange({ start: d, end: null })
    // A range can't run across days that are already unavailable
    const crosses = existing.some((u) => u.start > range.start && u.start <= d)
    setRange(crosses ? { start: d, end: null } : { start: range.start, end: d })
  }
  const end = range.end || range.start
  const affected = range.start ? BOOKED_CALLS.filter((c) => c.date >= range.start && c.date <= end) : []
  const monthBlocks = existing.filter((u) => parse(u.start).getMonth() === view.m && parse(u.start).getFullYear() === view.y)
  const move = (delta) => setView(({ y, m }) => { const d = new Date(y, m + delta, 1); return { y: d.getFullYear(), m: d.getMonth() } })

  return (
    <Modal onClose={onClose} labelledBy="ua-title" top={60}>
      <div className="modal-head">
        <div>
          <h2 id="ua-title" className="h20">Add unavailable days</h2>
          <p>Pick the days you're not available. No one can book you on these days.</p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><X size={18} /></button>
      </div>

      <div className="cal">
        <div className="cal-head">
          <button className="icon-btn" onClick={() => move(-1)} aria-label="Previous month"><CaretLeft size={16} /></button>
          <p>{MONTHS[view.m]} {view.y}</p>
          <button className="icon-btn" onClick={() => move(1)} aria-label="Next month"><CaretRight size={16} /></button>
        </div>
        <div className="cal-grid" role="grid">
          {WEEKDAYS.map((w) => <span key={w} className="cal-wd">{w}</span>)}
          {cells.map((d, i) => {
            if (!d) return <span key={'e' + i} />
            const key = iso(view.y, view.m, d)
            const past = key < MOCK_TODAY
            const off = blocked(key)
            const isStart = key === range.start, isEnd = key === end && range.start
            const inside = range.start && key > range.start && key < end
            const cls = ['cal-day', past && 'past', off && 'off', (isStart || isEnd) && 'edge', isStart && 'start', isEnd && 'end', inside && 'mid'].filter(Boolean).join(' ')
            return (
              <button key={key} className={cls} disabled={past || !!off} onClick={() => pick(key)}
                aria-pressed={!!(isStart || isEnd || inside)} aria-label={fmt(key, { weekday: 'long', month: 'long', day: 'numeric' })}>
                {d}
              </button>
            )
          })}
        </div>
        {monthBlocks.map((u) => (
          <p key={u.id} className="cal-foot">{fmt(u.start, { month: 'short' })} {rangeLabel(u.start, u.end).days} is already unavailable{u.note ? ` (${u.note})` : ''}</p>
        ))}
      </div>

      {range.start && (
        <p className="ua-summary">
          <CalendarBlank size={16} />
          {fmt(range.start, { weekday: 'short', month: 'short', day: 'numeric' })}
          {range.end && range.end !== range.start ? ` – ${fmt(range.end, { weekday: 'short', month: 'short', day: 'numeric' })}` : ''}
          {' · '}{daysBetween(range.start, end)} {daysBetween(range.start, end) === 1 ? 'day' : 'days'} unavailable
        </p>
      )}

      <div className="msg-field">
        <label htmlFor="ua-note">Note for yourself <span>(optional)</span></label>
        <div className="input-box">
          <input id="ua-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Goa shoot" maxLength={40} />
        </div>
      </div>

      {affected.length > 0 && (
        <div className="affected">
          <p className="af-title"><Warning size={16} weight="fill" /> {affected.length} booked {affected.length === 1 ? 'call falls' : 'calls fall'} on these days</p>
          {affected.map((c) => (
            <p key={c.name} className="af-row"><strong>{c.name}</strong><span>{c.label}</span></p>
          ))}
          <p className="af-note">These calls stay booked. If you can't make one, cancel it from Upcoming — they'll get your booking link to pick another time.</p>
        </div>
      )}

      <div className="modal-footer">
        <button className="btn btn-light btn-md" onClick={onClose}>Cancel</button>
        <button className="btn btn-dark btn-md" disabled={!range.start}
          onClick={() => onAdd({ id: 'u' + Date.now(), start: range.start, end, note: note.trim() })}>
          Add unavailable days
        </button>
      </div>
    </Modal>
  )
}
