import { Phone, VideoCamera } from '@phosphor-icons/react'

const TINTS = ['#fde7d4', '#dcefe5', '#e4e0f7', '#dbeaf7', '#f7dde6', '#efe8d3']

// The Figma file uses illustrated avatars; initials on a soft tint stand in for them
export function Avatar({ name, size = 24, dark = false }) {
  const tint = TINTS[name.charCodeAt(0) % TINTS.length]
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42), background: dark ? 'var(--ink-2)' : tint, color: dark ? '#fff' : 'var(--text-primary)' }}
      aria-hidden="true"
    >
      {name[0]}
    </span>
  )
}

export function CallTypeIcon({ type, size = 14 }) {
  return type === 'Video' ? <VideoCamera size={size} /> : <Phone size={size} />
}
