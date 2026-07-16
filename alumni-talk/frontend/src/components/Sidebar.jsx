import { NavLink } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import './Sidebar.css'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', glyph: 'D' },
  { to: '/posts', label: 'Posts', glyph: 'P' },
  { to: '/alumni', label: 'Alumni directory', glyph: 'A' },
  { to: '/students', label: 'Student directory', glyph: 'S' },
  { to: '/messages', label: 'Messages', glyph: 'M' },
  { to: '/profile', label: 'My profile', glyph: '•' },
]

export default function Sidebar() {
  const { user } = useAuth()

  return (
    <aside className="sidebar">
      <div className="sidebar__badge">
        <span className="sidebar__badge-year">{user?.role === 'ALUMNI' ? 'Alumni' : 'Student'}</span>
      </div>
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => 'sidebar__link' + (isActive ? ' sidebar__link--active' : '')}
          >
            <span className="sidebar__glyph">{item.glyph}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
