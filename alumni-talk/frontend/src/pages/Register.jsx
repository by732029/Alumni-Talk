import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import '../styles/forms.css'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'STUDENT' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    setSubmitting(true)
    try {
      await register(form)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-card__mark">AT</div>
        <h1 className="auth-card__title">Join the network</h1>
        <p className="auth-card__subtitle">Connect as a student or an alumnus.</p>

        <form className="form" onSubmit={handleSubmit}>
          {error && <div className="form__error">{error}</div>}

          <div className="form__field">
            <label className="form__label" htmlFor="name">Full name</label>
            <input
              className="form__input"
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
            />
          </div>

          <div className="form__field">
            <label className="form__label" htmlFor="email">Email</label>
            <input
              className="form__input"
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div className="form__field">
            <label className="form__label" htmlFor="password">Password</label>
            <input
              className="form__input"
              id="password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
            <span className="form__hint">At least 8 characters.</span>
          </div>

          <div className="form__field">
            <span className="form__label">I am a...</span>
            <div className="form__radio-group">
              {['STUDENT', 'ALUMNI'].map((roleOption) => (
                <label
                  key={roleOption}
                  className={`form__radio-option ${form.role === roleOption ? 'form__radio-option--checked' : ''}`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={roleOption}
                    checked={form.role === roleOption}
                    onChange={handleChange}
                  />
                  {roleOption === 'STUDENT' ? 'Student' : 'Alumnus / Alumna'}
                </label>
              ))}
            </div>
          </div>

          <button className="form__submit" type="submit" disabled={submitting}>
            {submitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  )
}
