import { Link } from 'react-router'
import './PostCard.css'

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <header className="post-card__header">
        <div className="post-card__avatar">{post.author?.name?.charAt(0) ?? '?'}</div>
        <div>
          <p className="post-card__author">{post.author?.name}</p>
          <p className="post-card__date">{formatDate(post.createdAt)}</p>
        </div>
      </header>

      <Link to={`/posts/${post.id}`} className="post-card__body">
        <h3 className="post-card__title">{post.title}</h3>
        <p className="post-card__description">{post.description}</p>
      </Link>

      <footer className="post-card__footer">
        <Link to={`/posts/${post.id}`} className="post-card__comments">
          {post.commentCount} {post.commentCount === 1 ? 'comment' : 'comments'}
        </Link>
      </footer>
    </article>
  )
}
