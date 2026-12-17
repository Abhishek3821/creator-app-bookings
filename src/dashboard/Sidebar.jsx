import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  BookOpen, CalendarBlank, CaretDown, CaretRight, CaretUp, ChartBar, ChatCircleDots,
  Handshake, House, Images, Lightning, SignOut, Wallet,
} from '@phosphor-icons/react'
import { useAuth } from '../context/auth'

const GROUPS = [
  { label: 'OVERVIEW', items: [
    { to: '/home', label: 'Home', icon: House },
    { to: '/bookings', label: 'Bookings', icon: CalendarBlank },
    { to: '/messages', label: 'Messages', icon: ChatCircleDots },
    { to: '/analytics', label: 'Analytics', icon: ChartBar },
  ] },
  { label: 'MAIN', items: [
    { to: '/brands', label: 'Brands & Work', icon: Handshake, badge: 3 },
    { to: '/dm-automation', label: 'DM Automation', icon: Lightning },
    { to: '/scheduling', label: 'Scheduling Posts', icon: Images },
  ] },
  { label: 'MORE', items: [
    { to: '/wallet', label: 'Wallet & Earnings', icon: Wallet },
    { to: '/learn', label: 'Learn & Earn', icon: BookOpen },
  ] },
]

const initials = (name) => name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

export default function Sidebar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [menu, setMenu] = useState(false)
  const name = user?.firstName ? `${user.firstName} ${user.lastName}` : 'Karina Dang'
  const email = user?.email || 'karinadang.design@gmail.com'
  const handle = user?.username || 'aanya'

  return (
    <aside className="sidebar">
      <div className="sb-brand">
        <span className="sb-logo" aria-hidden="true" />
        <span>Creators.app</span>
      </div>

      <div className="sb-website">
        <p className="sb-caption">YOUR WEBSITE</p>
        <a className="sb-site-pill" href="#" onClick={(e) => e.preventDefault()}>
          <span className="sb-avatar">{user?.photo ? <img src={user.photo} alt="" /> : initials(user?.firstName ? name : 'Aanya Kapoor')}</span>
          <span className="sb-site-url">creators.app/{handle}</span>
          <CaretRight size={14} />
        </a>
      </div>

      <nav className="sb-nav" aria-label="Main">
        {GROUPS.map((g) => (
          <div key={g.label} className="sb-group">
            <p className="sb-caption">{g.label}</p>
            {g.items.map(({ to, label, icon: Icon, badge }) => (
              <NavLink key={to} to={to} className={({ isActive }) => `sb-item ${isActive ? 'active' : ''}`}>
                <Icon size={16} />
                <span>{label}</span>
                {badge && <span className="sb-badge">{badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <div className="sb-account-wrap">
        {menu && (
          <div className="sb-menu" role="menu">
            <button role="menuitem" onClick={() => { signOut(); navigate('/') }}>
              <SignOut size={16} /> Sign out
            </button>
          </div>
        )}
        <button className="sb-account" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-haspopup="menu">
          <span className="sb-avatar">{user?.photo ? <img src={user.photo} alt="" /> : initials(name)}</span>
          <span className="sb-account-text">
            <span className="sb-account-name">{name}</span>
            <span className="sb-account-email">{email}</span>
          </span>
          <span className="sb-carets"><CaretUp size={12} /><CaretDown size={12} /></span>
        </button>
      </div>
    </aside>
  )
}
