import { Briefcase } from 'lucide-react'
import JobCard from '../components/JobCard'
import { usePlacement } from '../context/PlacementContext'

/**
 * Job Listings page displaying available campus placement opportunities.
 */
function Jobs() {
  const { jobs } = usePlacement()

  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="section-tag">Campus Drives</span>
          <h1>Available Job Opportunities</h1>
          <p>
            Explore {jobs.length} open campus placement and internship roles from recruiting
            partner companies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {jobs.length === 0 ? (
            <div className="panel-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <Briefcase size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
              <h3>No Job Listings Found</h3>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.35rem' }}>
                No placement drives are currently listed. Check back soon!
              </p>
            </div>
          ) : (
            <div className="jobs-grid">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Jobs
