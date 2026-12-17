import { Check } from '@phosphor-icons/react'
import { useBookings } from '../context/BookingsContext'

export default function Toast() {
  const { toast } = useBookings()
  if (!toast) return null
  return (
    <div className="toast" role="status">
      <Check size={16} weight="bold" />
      <span><strong>{toast.title}</strong>{toast.sub && <span className="toast-sub"> · {toast.sub}</span>}</span>
      {toast.undo && <button onClick={toast.undo}>Undo</button>}
    </div>
  )
}
