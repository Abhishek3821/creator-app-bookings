import { useEffect } from 'react'

export default function Modal({ onClose, children, labelledBy, top = 245, width = 560, className = '' }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div
        className={`modal ${className}`}
        role="dialog" aria-modal="true" aria-labelledby={labelledBy}
        style={{ marginTop: `min(${top}px, max(24px, calc(100vh - 640px)))`, width }}
      >
        {children}
      </div>
    </div>
  )
}
