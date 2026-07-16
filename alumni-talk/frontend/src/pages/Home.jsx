import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import './Home.css'

export default function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="home">
      <header className="home__nav">
        <div className="home__brand">
          <span className="home__mark">AT</span>
          <span>Alumni Talk</span>
        </div>
        {isAuthenticated ? (
          <Link to="/dashboard" className="home__cta">Go to dashboard</Link>
        ) : (
          <div className="home__nav-actions">
            <Link to="/login">Log in</Link>
            <Link to="/register" className="home__cta">Join the network</Link>
          </div>
        )}
      </header>

      <main className="home__hero">
        <p className="home__eyebrow">A standing bulletin for students &amp; alumni</p>
        <h1 className="home__headline">
          Every class stays<br />in session.
        </h1>
        <p className="home__lede">
          Alumni Talk keeps the conversation open long after graduation — students ask,
          alumni answer, and a running record of advice builds up for the next class behind them.
        </p>
        <div className="home__hero-actions">
          <Link to="/register" className="home__primary-btn">Create your profile</Link>
          <Link to="/login" className="home__secondary-btn">I already have an account</Link>
        </div>
      </main>

      <section className="home__features">
        <div className="home__feature">
          <span className="home__feature-seal">01</span>
          <h3>Ask &amp; answer</h3>
          <p>Post real questions about careers, courses, and next steps — and get answers from people who've been there.</p>
        </div>
        <div className="home__feature">
          <span className="home__feature-seal">02</span>
          <h3>Find your people</h3>
          <p>Browse alumni by branch and graduation year, or see who's currently on campus.</p>
        </div>
        <div className="home__feature">
          <span className="home__feature-seal">03</span>
          <h3>Talk directly</h3>
          <p>Move from a public post to a direct conversation whenever it makes sense.</p>
        </div>
      </section>

      <footer className="home__footer">
        <span>Alumni Talk</span>
        <span>Built for students and alumni who stay in touch.</span>
      </footer>
    </div>
  )
}
