import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import AppLayout from '../components/AppLayout'
import CommentSection from '../components/CommentSection'
import { useAuth } from '../hooks/useAuth'
import { postService } from '../services/postService'
import '../styles/forms.css'
import './PostDetail.css'

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
}

export default function PostDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let active = true
    postService.getById(id).then((data) => { if (active) setPost(data) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  const isOwner = post && user && post.author?.id === user.userId

  const handleDelete = async () => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return
    setDeleting(true)
    try {
      await postService.remove(id)
      navigate('/posts')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <p className="empty-state">Loading post...</p>
      </AppLayout>
    )
  }

  if (!post) {
    return (
      <AppLayout>
        <p className="empty-state">This post couldn't be found.</p>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <article className="post-detail">
        <header className="post-detail__header">
          <div className="post-detail__avatar">{post.author?.name?.charAt(0) ?? '?'}</div>
          <div>
            <p className="post-detail__author">{post.author?.name}</p>
            <p className="post-detail__date">{formatDate(post.createdAt)}</p>
          </div>
          {isOwner && (
            <button className="btn-danger post-detail__delete" onClick={handleDelete} disabled={deleting}>
              {deleting ? 'Deleting...' : 'Delete post'}
            </button>
          )}
        </header>

        <h1 className="post-detail__title">{post.title}</h1>
        <p className="post-detail__description">{post.description}</p>

        <CommentSection postId={post.id} />
      </article>
    </AppLayout>
  )
}
