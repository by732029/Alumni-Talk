import { useEffect, useState } from 'react'
import { commentService } from '../services/postService'
import './CommentSection.css'

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    commentService.getForPost(postId)
      .then((data) => { if (active) setComments(data) })
      .catch(() => { if (active) setError('Could not load comments.') })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [postId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setSubmitting(true)
    setError('')
    try {
      const newComment = await commentService.create({ postId, commentText: text.trim() })
      setComments((prev) => [...prev, newComment])
      setText('')
    } catch {
      setError('Could not post your comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="comment-section">
      <h4 className="comment-section__heading">
        {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
      </h4>

      <form className="comment-section__form" onSubmit={handleSubmit}>
        <textarea
          className="comment-section__input"
          placeholder="Add to the discussion..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
        />
        <button className="comment-section__submit" type="submit" disabled={submitting || !text.trim()}>
          {submitting ? 'Posting...' : 'Post comment'}
        </button>
      </form>

      {error && <p className="comment-section__error">{error}</p>}

      {loading ? (
        <p className="comment-section__empty">Loading comments...</p>
      ) : comments.length === 0 ? (
        <p className="comment-section__empty">No comments yet — be the first to respond.</p>
      ) : (
        <ul className="comment-section__list">
          {comments.map((c) => (
            <li key={c.id} className="comment-section__item">
              <div className="comment-section__avatar">{c.authorName?.charAt(0) ?? '?'}</div>
              <div>
                <p className="comment-section__meta">
                  <strong>{c.authorName}</strong>
                  <span className="comment-section__timestamp">{formatDate(c.createdAt)}</span>
                </p>
                <p className="comment-section__text">{c.commentText}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
