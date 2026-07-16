import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import AppLayout from '../components/AppLayout'
import SealBadge from '../components/SealBadge'
import { useAuth } from '../hooks/useAuth'
import { userService } from '../services/userService'
import '../styles/forms.css'
import './Profile.css'

export default function Profile() {
  const { id } = useParams()
  const { user: currentUser } = useAuth()
  const isOwnProfile = !id || Number(id) === currentUser?.userId

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: '', bio: '', graduationYear: '', branch: '', profileImage: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const targetId = id || currentUser?.userId
    if (!targetId) return
    setLoading(true)
    userService.getById(targetId)
      .then((data) => {
        setProfile(data)
        setForm({
          name: data.name || '',
          bio: data.bio || '',
          graduationYear: data.graduationYear || '',
          branch: data.branch || '',
          profileImage: data.profileImage || '',
        })
      })
      .finally(() => setLoading(false))
  }, [id, currentUser?.userId])

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const updated = await userService.updateProfile({
        ...form,
        graduationYear: form.graduationYear ? Number(form.graduationYear) : null,
      })
      setProfile(updated)
      setEditing(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save your profile.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <AppLayout>
        <p className="empty-state">Loading profile...</p>
      </AppLayout>
    )
  }

  if (!profile) {
    return (
      <AppLayout>
        <p className="empty-state">Profile not found.</p>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="profile-page">
        <div className="profile-page__header">
          <SealBadge role={profile.role} graduationYear={profile.graduationYear} size="lg" />
          <div>
            <h1>{profile.name}</h1>
            <p className="profile-page__role">{profile.role === 'ALUMNI' ? 'Alumnus / Alumna' : 'Student'}</p>
          </div>
          {isOwnProfile && !editing && (
            <button className="btn-primary profile-page__edit-btn" onClick={() => setEditing(true)}>
              Edit profile
            </button>
          )}
        </div>

        {editing ? (
          <form className="form profile-page__form" onSubmit={handleSave}>
            {error && <div className="form__error">{error}</div>}

            <div className="form__field">
              <label className="form__label" htmlFor="name">Name</label>
              <input className="form__input" id="name" name="name" value={form.name} onChange={handleChange} />
            </div>

            <div className="form__field">
              <label className="form__label" htmlFor="bio">Bio</label>
              <textarea className="form__textarea" id="bio" name="bio" rows={4} value={form.bio} onChange={handleChange} />
            </div>

            <div className="profile-page__form-row">
              <div className="form__field">
                <label className="form__label" htmlFor="branch">Branch</label>
                <input className="form__input" id="branch" name="branch" value={form.branch} onChange={handleChange} />
              </div>
              <div className="form__field">
                <label className="form__label" htmlFor="graduationYear">Graduation year</label>
                <input
                  className="form__input"
                  id="graduationYear"
                  name="graduationYear"
                  type="number"
                  value={form.graduationYear}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form__field">
              <label className="form__label" htmlFor="profileImage">Profile image URL</label>
              <input className="form__input" id="profileImage" name="profileImage" value={form.profileImage} onChange={handleChange} />
            </div>

            <div className="profile-page__form-actions">
              <button className="form__submit" type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save changes'}
              </button>
              <button type="button" className="profile-page__cancel" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-page__details">
            <dl className="profile-page__facts">
              <div>
                <dt>Branch</dt>
                <dd>{profile.branch || 'Not set'}</dd>
              </div>
              <div>
                <dt>Graduation year</dt>
                <dd>{profile.graduationYear || 'Not set'}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{profile.email}</dd>
              </div>
            </dl>
            <div className="profile-page__bio">
              <h3>About</h3>
              <p>{profile.bio || 'This person hasn\'t written a bio yet.'}</p>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
