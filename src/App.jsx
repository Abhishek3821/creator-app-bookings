import { Navigate, Outlet, createBrowserRouter, useLocation } from 'react-router-dom'
import Landing from './pages/Landing'
import {
  CheckInboxStep, CreatePasswordStep, ForgotStep, PasswordStep, ProfileStep, SignInStep, VerifyStep,
} from './auth/Auth'
import DashboardLayout, { Placeholder } from './dashboard/DashboardLayout'
import Intro from './bookings/Intro'
import Calls from './bookings/Calls'
import Availability from './bookings/Availability'
import { useAuth } from './context/AuthContext'
import { useBookings } from './context/BookingsContext'
import './bookings/Intro.css'
import './bookings/Bookings.css'
import './bookings/Availability.css'

function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <DashboardLayout />
}

function RedirectIfSignedIn() {
  const { user } = useAuth()
  return user ? <Navigate to="/bookings" replace /> : <Outlet />
}

// Intro until hours are saved once, then the calls view
function BookingsHome() {
  const { setupDone } = useBookings()
  return setupDone ? <Calls /> : <Intro />
}

const SECTIONS = [
  ['home', 'Home'], ['messages', 'Messages'], ['analytics', 'Analytics'], ['brands', 'Brands & Work'],
  ['dm-automation', 'DM Automation'], ['scheduling', 'Scheduling Posts'], ['wallet', 'Wallet & Earnings'], ['learn', 'Learn & Earn'],
]

export const routes = [
  { path: '/', element: <Landing /> },
  {
    path: '/login',
    element: <RedirectIfSignedIn />,
    children: [
      { index: true, element: <SignInStep /> },
      { path: 'password', element: <PasswordStep /> },
      { path: 'create-password', element: <CreatePasswordStep /> },
      { path: 'verify', element: <VerifyStep /> },
      { path: 'forgot', element: <ForgotStep /> },
      { path: 'check-inbox', element: <CheckInboxStep /> },
      { path: 'profile', element: <ProfileStep /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      { path: '/bookings', element: <BookingsHome /> },
      { path: '/bookings/intro', element: <Intro /> },
      { path: '/bookings/calls', element: <Calls /> },
      { path: '/bookings/availability', element: <Availability /> },
      ...SECTIONS.map(([path, title]) => ({ path: '/' + path, element: <Placeholder title={title} /> })),
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]

export const router = createBrowserRouter(routes)
