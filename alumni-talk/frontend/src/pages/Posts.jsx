import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import AppLayout from '../components/AppLayout'
import PostCard from '../components/PostCard'
import { postService } from '../services/postService'
import '../styles/forms.css'

export default function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    postService.getAll()
      .then(setPosts)
      .catch(() => setError('Could not load posts.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <h1>Posts</h1>
          <p>Questions, advice, and updates from across the network.</p>
        </div>
        <Link to="/posts/new" className="btn-primary">Share a post</Link>
      </div>

      {loading ? (
        <p className="empty-state">Loading posts...</p>
      ) : error ? (
        <p className="empty-state">{error}</p>
      ) : posts.length === 0 ? (
        <p className="empty-state">No posts yet. Be the first to share something with the network.</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </AppLayout>
  )
}
