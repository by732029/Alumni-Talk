import { useEffect, useMemo, useState } from 'react'
import AppLayout from './AppLayout'
import AlumniCard from './AlumniCard'
import '../styles/forms.css'
import './DirectoryList.css'

export default function DirectoryList({ title, subtitle, fetcher }) {
  const [people, setPeople] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let active = true
    fetcher().then((data) => { if (active) setPeople(data) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [fetcher])

  const filtered = useMemo(() => {
    if (!query.trim()) return people
    const q = query.toLowerCase()
    return people.filter((p) =>
      p.name?.toLowerCase().includes(q) || p.branch?.toLowerCase().includes(q)
    )
  }, [people, query])

  return (
    <AppLayout>
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      <input
        className="form__input directory-list__search"
        placeholder="Search by name or branch..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading ? (
        <p className="empty-state">Loading directory...</p>
      ) : filtered.length === 0 ? (
        <p className="empty-state">No one matches that search yet.</p>
      ) : (
        <div className="directory-list__grid">
          {filtered.map((person) => (
            <AlumniCard key={person.id} user={person} />
          ))}
        </div>
      )}
    </AppLayout>
  )
}
