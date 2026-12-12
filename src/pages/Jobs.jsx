import { useState } from 'react'
import { Briefcase, Building2, RotateCcw, Search } from 'lucide-react'
import JobCard from '../components/JobCard'
import ApplyFeedbackAlert from '../components/ApplyFeedbackAlert'
import { usePlacement } from '../context/PlacementContext'
import { useJobApply } from '../utils/useJobApply'
import { JOB_CATEGORIES } from '../data/sampleJobs'

/**
 * Job Listings page displaying available campus placement opportunities
 * with search by title/company and category filtering.
 */
function Jobs() {
  const { jobs } = usePlacement()
  const { feedback, checkHasApplied, handleApply, clearFeedback } = useJobApply()
  const [titleQuery, setTitleQuery] = useState('')
  const [companyQuery, setCompanyQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = Array.from(
    new Set([...JOB_CATEGORIES, ...jobs.map((job) => job.category).filter(Boolean)])
  )

  const normalizedTitle = titleQuery.trim().toLowerCase()
  const normalizedCompany = companyQuery.trim().toLowerCase()
  const hasActiveFilters =
    Boolean(normalizedTitle) || Boolean(normalizedCompany) || selectedCategory !== 'All'

  const filteredJobs = jobs.filter((job) => {
    const matchesTitle = job.title.toLowerCase().includes(normalizedTitle)
    const matchesCompany = job.company.toLowerCase().includes(normalizedCompany)
    const matchesCategory =
      selectedCategory === 'All' || job.category === selectedCategory
    return matchesTitle && matchesCompany && matchesCategory
  })

  const clearFilters = () => {
    setTitleQuery('')
    setCompanyQuery('')
    setSelectedCategory('All')
  }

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
          <div className="jobs-toolbar">
            <div className="filter-bar">
              <div className="search-input-wrap">
                <Search size={16} className="search-input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search by job title..."
                  aria-label="Search by job title"
                  value={titleQuery}
                  onChange={(e) => setTitleQuery(e.target.value)}
                />
              </div>

              <div className="search-input-wrap">
                <Building2 size={16} className="search-input-icon" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search by company..."
                  aria-label="Search by company"
                  value={companyQuery}
                  onChange={(e) => setCompanyQuery(e.target.value)}
                />
              </div>

              <select
                className="form-select"
                aria-label="Filter by job category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={clearFilters}
                disabled={!hasActiveFilters}
              >
                <RotateCcw size={15} />
                Clear
              </button>
            </div>
          </div>

          <div className="results-summary">
            <span>
              Showing <strong>{filteredJobs.length}</strong> of <strong>{jobs.length}</strong>{' '}
              opportunities
            </span>
          </div>

          <ApplyFeedbackAlert feedback={feedback} onDismiss={clearFeedback} />

          {filteredJobs.length === 0 ? (
            <div className="panel-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
              <Briefcase size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
              <h3>No Matching Job Listings</h3>
              <p style={{ color: 'var(--color-text-muted)', marginTop: '0.35rem', marginBottom: '1rem' }}>
                Try adjusting your job title, company search, or category filter.
              </p>
              {hasActiveFilters && (
                <button type="button" className="btn btn-outline btn-sm" onClick={clearFilters}>
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="jobs-grid">
              {filteredJobs.map((job) => (
                <JobCard
                  key={job.id}
                  job={job}
                  hasApplied={checkHasApplied(job.id)}
                  onApply={handleApply}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Jobs
