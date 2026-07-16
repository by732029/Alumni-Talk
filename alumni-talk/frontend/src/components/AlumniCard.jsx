import { Link } from 'react-router'
import SealBadge from './SealBadge'
import './AlumniCard.css'

export default function AlumniCard({ user }) {
  return (
    <div className="alumni-card">
      <Link to={`/profile/${user.id}`} className="alumni-card__main">
        <SealBadge role={user.role} graduationYear={user.graduationYear} size="md" />
        <div className="alumni-card__info">
          <h4 className="alumni-card__name">{user.name}</h4>
          <p className="alumni-card__meta">
            {user.branch || 'Branch not set'}
            {user.graduationYear ? ` · Class of ${user.graduationYear}` : ''}
          </p>
        </div>
      </Link>
      <Link to={`/messages?to=${user.id}`} className="alumni-card__message-btn">
        Message
      </Link>
    </div>
  )
}
