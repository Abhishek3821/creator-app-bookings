import { Link } from 'react-router-dom'
import './Landing.css'

// Lo-fi landing page from the Figma file. It also sits blurred behind the sign-in card.
export default function Landing({ inert = false }) {
  return (
    <div className="landing" aria-hidden={inert || undefined} inert={inert || undefined}>
      <header className="lf-nav">
        <div className="lf-logo" aria-label="Logo" />
        <nav className="lf-links">
          <a href="#">Nav 1</a><a href="#">Nav 2</a><a href="#">Nav 3</a><a href="#">Nav 4</a>
        </nav>
        <div className="lf-actions">
          <Link to="/login" className="lf-signin">Sign In</Link>
          <Link to="/login" className="lf-join">Join as a Creator</Link>
        </div>
      </header>
      <section className="lf-hero">
        <p className="lf-eyebrow">PLACEHOLDER EYEBROW TEXT</p>
        <h1>Lo-Fi Dummy Headline Goes Here</h1>
        <p className="lf-copy">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="lf-ctas">
          <Link to="/login" className="lf-primary">Get Started</Link>
          <a href="#" className="lf-secondary">Learn More</a>
        </div>
        <div className="lf-image">IMAGE PLACEHOLDER</div>
      </section>
    </div>
  )
}
