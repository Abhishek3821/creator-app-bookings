import { useEffect, useRef, useState } from 'react'
import { Check, Plus, Trash } from '@phosphor-icons/react'
import { DAYS, TIME_OPTIONS, formatSlot, to12h } from '../data/mock'

function usePopover() {
  const [open, setOpen] = useState(false)
  const ref = useRef()
  useEffect(() => {
    if (!open) return
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [open])
  return { open, setOpen, ref }
}

const overlaps = (slots, skip, [a, b]) => slots.some(([s, e], i) => i !== skip && a < e && b > s)

// C25 · Edit one time block. Times already used by another block are greyed out.
function SlotEditor({ slots, index, onSave, onRemove, onClose }) {
  const isNew = index === slots.length
  const base = isNew ? defaultNewSlot(slots) : slots[index]
  const [start, setStart] = useState(base[0])
  const [end, setEnd] = useState(base[1])
  const invalid = end <= start || overlaps(slots, index, [start, end])
  const inUse = (t) => slots.some(([s, e], i) => i !== index && t >= s && t < e)

  return (
    <div className="popover slot-editor" role="dialog" aria-label="Edit time block">
      <div className="se-row">
        <label>From
          <select value={start} onChange={(e) => setStart(e.target.value)}>
            {TIME_OPTIONS.map((t) => <option key={t} value={t} disabled={inUse(t)}>{to12h(t)}{inUse(t) ? ' · In use' : ''}</option>)}
          </select>
        </label>
        <label>To
          <select value={end} onChange={(e) => setEnd(e.target.value)}>
            {[...TIME_OPTIONS, '24:00'].filter((t) => t > start).map((t) => (
              <option key={t} value={t}>{t === '24:00' ? '12:00 AM' : to12h(t)}</option>
            ))}
          </select>
        </label>
      </div>
      <p className={`se-help ${invalid ? 'bad' : ''}`}>
        {invalid ? 'This overlaps another block. Pick a different time.' : 'Times already in your hours are greyed out.'}
      </p>
      <div className="se-actions">
        {!isNew && <button className="btn btn-light btn-sm" onClick={onRemove}><Trash size={14} /> Remove</button>}
        <span className="spacer" />
        <button className="btn btn-light btn-sm" onClick={onClose}>Cancel</button>
        <button className="btn btn-dark btn-sm" disabled={invalid} onClick={() => onSave([start, end])}>Done</button>
      </div>
    </div>
  )
}

function defaultNewSlot(slots) {
  const last = slots.at(-1)?.[1] ?? '09:00'
  const i = Math.min(TIME_OPTIONS.indexOf(last) + 2, TIME_OPTIONS.length - 2)
  const start = TIME_OPTIONS[Math.max(i, 0)] || '18:00'
  return [start, TIME_OPTIONS[TIME_OPTIONS.indexOf(start) + 2] || '23:30']
}

// C26 · Copy one day's hours to other days
function CopyPopover({ day, hours, onApply, onClose }) {
  const [picked, setPicked] = useState([])
  const toggle = (d) => setPicked((p) => (p.includes(d) ? p.filter((x) => x !== d) : [...p, d]))
  const slots = hours[day].slots
  return (
    <div className="popover copy-pop" role="dialog" aria-label={`Copy ${day}'s hours`}>
      <p className="cp-title">Copy {day}’s hours to</p>
      <p className="cp-slots">{slots.length ? slots.map(formatSlot).join(', ') : 'Unavailable'}</p>
      <div className="cp-days">
        {DAYS.filter((d) => d !== day).map((d) => (
          <label key={d} className="cp-day">
            <input type="checkbox" checked={picked.includes(d)} onChange={() => toggle(d)} />
            <span className="checkbox" aria-hidden="true">{picked.includes(d) && <Check size={11} weight="bold" />}</span>
            <span>{d}</span>
            {!hours[d].on && <span className="cp-off">Turns it on</span>}
          </label>
        ))}
      </div>
      <p className="cp-note">Replaces the hours on the days you pick.</p>
      <div className="se-actions">
        <span className="spacer" />
        <button className="btn btn-light btn-sm" onClick={onClose}>Cancel</button>
        <button className="btn btn-dark btn-sm" disabled={!picked.length} onClick={() => onApply(picked)}>Copy hours</button>
      </div>
    </div>
  )
}

export default function HoursRow({ day, hours, setHours }) {
  const { on, slots } = hours[day]
  const [editing, setEditing] = useState(null)
  const slotPop = usePopover()
  const copyPop = usePopover()

  const update = (patch) => setHours((h) => ({ ...h, [day]: { ...h[day], ...patch } }))
  const sorted = (list) => [...list].sort((a, b) => a[0].localeCompare(b[0]))

  const toggleDay = () => update(on ? { on: false } : { on: true, slots: slots.length ? slots : [['10:00', '18:00']] })
  const openEditor = (i) => { setEditing(i); slotPop.setOpen(true) }
  const save = (slot) => {
    const next = [...slots]
    next[editing] = slot
    update({ slots: sorted(next) })
    slotPop.setOpen(false)
  }
  const remove = () => {
    const next = slots.filter((_, i) => i !== editing)
    update(next.length ? { slots: next } : { slots: [], on: false })
    slotPop.setOpen(false)
  }
  const applyCopy = (days) => {
    setHours((h) => {
      const copy = { ...h }
      days.forEach((d) => { copy[d] = { on: slots.length > 0 && on, slots: slots.map((s) => [...s]) } })
      return copy
    })
    copyPop.setOpen(false)
  }

  return (
    <div className={`day-row ${on ? '' : 'off'}`}>
      <label className="day-check">
        <input type="checkbox" checked={on} onChange={toggleDay} aria-label={`${day} available`} />
        <span className="checkbox lg" aria-hidden="true">{on && <Check size={13} weight="bold" />}</span>
        <span className="day-name">{day}</span>
      </label>

      <div className="day-slots" ref={slotPop.ref}>
        {on ? (
          <>
            {slots.map((s, i) => (
              <button key={s.join()} className={`time-block ${slotPop.open && editing === i ? 'editing' : ''}`} onClick={() => openEditor(i)}>
                {formatSlot(s)}
              </button>
            ))}
            <button className="add-block" onClick={() => openEditor(slots.length)} aria-label={`Add hours on ${day}`}>
              <Plus size={12} weight="bold" />
            </button>
            {slotPop.open && (
              <SlotEditor slots={slots} index={editing} onSave={save} onRemove={remove} onClose={() => slotPop.setOpen(false)} />
            )}
          </>
        ) : <span className="day-unavailable">Unavailable</span>}
      </div>

      <div className="copy-wrap" ref={copyPop.ref}>
        <button className="copy-link" onClick={() => copyPop.setOpen((o) => !o)} aria-expanded={copyPop.open}>Copy</button>
        {copyPop.open && <CopyPopover day={day} hours={hours} onApply={applyCopy} onClose={() => copyPop.setOpen(false)} />}
      </div>
    </div>
  )
}
