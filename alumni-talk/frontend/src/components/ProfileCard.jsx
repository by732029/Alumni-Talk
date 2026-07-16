import { Link } from 'react-router'
import SealBadge from './SealBadge'
import './ProfileCard.css'

export default function ProfileCard({ user }) {
  return (
    <Link to={`/profile/${user.id}`} className="profile-card">
      <SealBadge role={user.role} graduationYear={user.graduationYear} size="lg" />
      <div className="profile-card__info">
        <h3 className="profile-card__name">{user.name}</h3>
        {user.branch && <p className="profile-card__branch">{user.branch}</p>}
        {user.bio && <p className="profile-card__bio">{user.bio}</p>}
      </div>
    </Link>
  )
}
