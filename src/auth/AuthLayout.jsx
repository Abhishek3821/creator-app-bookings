import Landing from '../pages/Landing'
import './Auth.css'

export default function AuthLayout({ children, strongBlur = false }) {
  return (
    <div className={`auth-screen ${strongBlur ? 'strong' : ''}`}>
      <Landing inert />
      <div className={`auth-overlay ${strongBlur ? 'strong' : ''}`}>
        {children}
      </div>
    </div>
  )
}
