import { Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SignInStep from './auth/SignInStep'
import PasswordStep from './auth/PasswordStep'
import CreatePasswordStep from './auth/CreatePasswordStep'
import VerifyStep from './auth/VerifyStep'
import ForgotStep from './auth/ForgotStep'
import CheckInboxStep from './auth/CheckInboxStep'
import ProfileStep from './auth/ProfileStep'
import { Placeholder } from './dashboard/DashboardLayout'
import Intro from './bookings/Intro'
import Calls from './bookings/Calls'
import Availability from './bookings/Availability'
import { BookingsHome, RedirectIfSignedIn, RequireAuth } from './guards'
import './bookings/Intro.css'
import './bookings/Bookings.css'
import './bookings/Availability.css'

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
