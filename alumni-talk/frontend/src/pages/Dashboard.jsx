import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import AppLayout from '../components/AppLayout'
import PostCard from '../components/PostCard'
import { useAuth } from '../hooks/useAuth'
import { postService } from '../services/postService'
import '../styles/forms.css'
import './Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const [recentPosts, setRecentPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    postService.getAll()
      .then((data) => setRecentPosts(data.slice(0, 4)))
      .finally(() => setLoading(false))
  }, [])

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <h1>Welcome back, {user?.name?.split(' ')[0]}</h1>
          <p>Here's what's happening across the network.</p>
        </div>
        <Link to="/posts/new" className="btn-primary">Share a post</Link>
      </div>

      <div className="dashboard__grid">
        <section>
          <h2 className="dashboard__section-title">Recent posts</h2>
          {loading ? (
            <p className="empty-state">Loading posts...</p>
          ) : recentPosts.length === 0 ? (
            <p className="empty-state">No posts yet. Be the first to share something.</p>
          ) : (
            recentPosts.map((post) => <PostCard key={post.id} post={post} />)
          )}
          <Link to="/posts" className="dashboard__view-all">View all posts →</Link>
        </section>

        <aside className="dashboard__side">
          <div className="dashboard__panel">
            <h3>Quick links</h3>
            <ul className="dashboard__links">
              <li><Link to="/alumni">Browse alumni directory</Link></li>
              <li><Link to="/students">Browse student directory</Link></li>
              <li><Link to="/messages">Open messages</Link></li>
              <li><Link to="/profile">Edit your profile</Link></li>
            </ul>
          </div>
          <div className="dashboard__panel dashboard__panel--accent">
            <h3>Your role</h3>
            <p>
              {user?.role === 'ALUMNI'
                ? 'You\'re signed in as an alumnus. Students can reach out to you for mentorship — keep your profile up to date.'
                : 'You\'re signed in as a student. Browse the alumni directory to find mentors in your field.'}
            </p>
          </div>
        </aside>
      </div>
    </AppLayout>
  )
}
