import { useState } from 'react'
import { useNavigate } from 'react-router'
import AppLayout from '../components/AppLayout'
import { postService } from '../services/postService'
import '../styles/forms.css'

export default function CreatePost() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const created = await postService.create(form)
      navigate(`/posts/${created.id}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not publish your post. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <h1>Share a post</h1>
          <p>Ask a question or share something useful with the network.</p>
        </div>
      </div>

      <form className="form" style={{ maxWidth: 600 }} onSubmit={handleSubmit}>
        {error && <div className="form__error">{error}</div>}

        <div className="form__field">
          <label className="form__label" htmlFor="title">Title</label>
          <input
            className="form__input"
            id="title"
            name="title"
            required
            maxLength={200}
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. How did you land your first internship?"
          />
        </div>

        <div className="form__field">
          <label className="form__label" htmlFor="description">Details</label>
          <textarea
            className="form__textarea"
            id="description"
            name="description"
            rows={8}
            required
            maxLength={3000}
            value={form.description}
            onChange={handleChange}
            placeholder="Add context so the community can give you a useful answer..."
          />
        </div>

        <button className="form__submit" type="submit" disabled={submitting}>
          {submitting ? 'Publishing...' : 'Publish post'}
        </button>
      </form>
    </AppLayout>
  )
}
