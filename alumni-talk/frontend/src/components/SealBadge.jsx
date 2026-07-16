import './SealBadge.css'

/**
 * The recurring visual signature of Alumni Talk: a circular seal, styled
 * after a class ring / wax seal, marking a person's role and class year.
 */
export default function SealBadge({ role, graduationYear, size = 'md' }) {
  const isAlumni = role === 'ALUMNI'
  return (
    <div className={`seal-badge seal-badge--${size} ${isAlumni ? 'seal-badge--alumni' : 'seal-badge--student'}`}>
      <span className="seal-badge__ring">
        <span className="seal-badge__initial">{isAlumni ? 'A' : 'S'}</span>
      </span>
      {graduationYear && <span className="seal-badge__year">'{String(graduationYear).slice(-2)}</span>}
    </div>
  )
}
