import Landing from '../pages/Landing'

// Sign-in steps sit on top of the landing page with a white, blurred overlay.
// The first step uses a lighter blur, the later steps a stronger one (as in Figma).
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
