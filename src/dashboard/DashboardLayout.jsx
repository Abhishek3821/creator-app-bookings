import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Toast from '../components/Toast'
import './Dashboard.css'

export default function DashboardLayout() {
  return (
    <div className="dash">
      <Sidebar />
      <main className="dash-main">
        <Outlet />
      </main>
      <Toast />
    </div>
  )
}

export function Placeholder({ title }) {
  return (
    <div className="page placeholder-page">
      <h1 className="page-title">{title}</h1>
      <p className="page-sub">This section isn't part of the assignment. Open Bookings to see the booking flow.</p>
    </div>
  )
}
