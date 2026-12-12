import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Tag,
} from 'lucide-react'
import ApplyFeedbackAlert from '../components/ApplyFeedbackAlert'
import { usePlacement } from '../context/PlacementContext'
import { useJobApply } from '../utils/useJobApply'

/**
 * Job Details page displaying complete information for a single job listing.
 */
function JobDetails() {
  const { id } = useParams()
  const { jobs } = usePlacement()
  const { feedback, checkHasApplied, handleApply, clearFeedback } = useJobApply()

  const job = jobs.find((item) => item.id === id)

  if (!job) {
    return (
      <section className="section">
        <div className="container">
          <div className="not-found-card">
            <h1>Job Not Found</h1>
            <p className="not-found-text">
              This job listing may have been removed or the link is invalid.
            </p>
            <Link to="/jobs" className="btn btn-primary">
              <ArrowLeft size={16} />
              Back to All Jobs
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const skillsList = Array.isArray(job.skills) ? job.skills : []
  const alreadyApplied = checkHasApplied(job.id)

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <Link to="/jobs" className="text-link" style={{ marginBottom: '0.85rem' }}>
            <ArrowLeft size={16} />
            Back to Job Listings
          </Link>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
            <span className="job-pill">{job.type}</span>
            <span className="job-category-chip">
              <Tag size={12} />
              {job.category}
            </span>
          </div>
          <h1>{job.title}</h1>
          <p className="job-company" style={{ marginTop: '0.35rem', fontSize: '1rem' }}>
            <Building2 size={17} />
            {job.company}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ApplyFeedbackAlert feedback={feedback} onDismiss={clearFeedback} />

          <div className="job-details-grid">
            <article className="panel-card">
            <h2>Role Overview &amp; Description</h2>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '0.65rem' }}>
              {job.description}
            </p>

            <div className="job-details-section">
              <h2>Required Skills</h2>
              {skillsList.length > 0 ? (
                <div className="skill-tags">
                  {skillsList.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--color-text-muted)' }}>No specific skills listed.</p>
              )}
            </div>
          </article>

          <aside className="panel-card">
            <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Job Summary</h2>
            <ul className="job-summary-list">
              <li>
                <span className="job-summary-label">
                  <Building2 size={15} /> Company
                </span>
                <strong>{job.company}</strong>
              </li>
              <li>
                <span className="job-summary-label">
                  <MapPin size={15} /> Location
                </span>
                <strong>{job.location}</strong>
              </li>
              <li>
                <span className="job-summary-label">
                  <Briefcase size={15} /> Job Type
                </span>
                <strong>{job.type}</strong>
              </li>
              <li>
                <span className="job-summary-label">
                  <Tag size={15} /> Category
                </span>
                <strong>{job.category}</strong>
              </li>
              <li>
                <span className="job-summary-label">
                  <Calendar size={15} /> Deadline
                </span>
                <strong>{job.deadline}</strong>
              </li>
              {job.createdAt && (
                <li>
                  <span className="job-summary-label">
                    <Clock size={15} /> Posted On
                  </span>
                  <strong>{job.createdAt}</strong>
                </li>
              )}
            </ul>

            {alreadyApplied ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <span
                  className="applied-pill"
                  style={{ justifyContent: 'center', padding: '0.65rem 1rem' }}
                >
                  <CheckCircle2 size={16} />
                  Already Applied
                </span>
                <Link to="/student/applications" className="btn btn-outline" style={{ width: '100%' }}>
                  View My Applications
                </Link>
              </div>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => handleApply(job)}
              >
                Apply Now
              </button>
            )}
          </aside>
          </div>
        </div>
      </section>
    </div>
  )
}

export default JobDetails
