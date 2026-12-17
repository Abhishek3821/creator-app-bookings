import { Navigate, Outlet, useLocation } from 'react-router-dom'
import DashboardLayout from './dashboard/DashboardLayout'
import Intro from './bookings/Intro'
import Calls from './bookings/Calls'
import { useAuth } from './context/auth'
import { useBookings } from './context/bookings'

export function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <DashboardLayout />
}

export function RedirectIfSignedIn() {
  const { user } = useAuth()
  return user ? <Navigate to="/bookings" replace /> : <Outlet />
}

export function BookingsHome() {
  const { setupDone } = useBookings()
  return setupDone ? <Calls /> : <Intro />
}
