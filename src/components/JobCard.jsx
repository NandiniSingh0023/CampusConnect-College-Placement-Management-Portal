import { Link } from 'react-router-dom'
import { Building2, Calendar, CheckCircle2, MapPin, Tag } from 'lucide-react'

/**
 * Reusable card displaying a campus placement opportunity and quick actions.
 */
function JobCard({ job, hasApplied = false, onApply }) {
  const skillsList = Array.isArray(job.skills) ? job.skills : []

  return (
    <article className="job-card">
      <div className="job-card-header">
        <span className="job-pill">{job.type}</span>
        <span className="job-category-chip">
          <Tag size={12} />
          {job.category}
        </span>
      </div>

      <div>
        <h3 className="job-card-title">{job.title}</h3>
        <p className="job-company" style={{ marginTop: '0.25rem' }}>
          <Building2 size={15} />
          {job.company}
        </p>
      </div>

      <p className="job-card-desc">{job.description}</p>

      {skillsList.length > 0 && (
        <div className="skill-tags">
          {skillsList.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="job-card-meta-row">
        <span>
          <MapPin size={14} />
          {job.location}
        </span>
        <span>
          <Calendar size={14} />
          Deadline: {job.deadline}
        </span>
      </div>

      <div className="job-card-actions">
        <Link to={`/jobs/${job.id}`} className="btn btn-outline btn-sm">
          View Details
        </Link>

        {onApply ? (
          hasApplied ? (
            <span className="applied-pill">
              <CheckCircle2 size={14} />
              Applied
            </span>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onApply(job)}
            >
              Apply Now
            </button>
          )
        ) : (
          <Link to={`/jobs/${job.id}`} className="btn btn-primary btn-sm">
            Apply
          </Link>
        )}
      </div>
    </article>
  )
}

export default JobCard
