import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import './Navbar.css'

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="navbar">
      <Link to="/" className="navbar__brand">
        <span className="navbar__mark">AT</span>
        <span className="navbar__wordmark">Alumni Talk</span>
      </Link>

      <nav className="navbar__actions">
        {isAuthenticated ? (
          <>
            <span className="navbar__greeting">
              Signed in as <strong>{user?.name}</strong>
            </span>
            <button className="navbar__logout" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar__link">Log in</Link>
            <Link to="/register" className="navbar__cta">Join the network</Link>
          </>
        )}
      </nav>
    </header>
  )
}
