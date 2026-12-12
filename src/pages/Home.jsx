import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Search,
  UserPlus,
} from 'lucide-react'

const FEATURED_JOBS = [
  {
    id: 'job-1',
    title: 'Frontend Developer Intern',
    company: 'TechNova Solutions',
    location: 'Bengaluru (Hybrid)',
    type: 'Internship',
    category: 'Software Development',
  },
  {
    id: 'job-2',
    title: 'Junior Software Engineer',
    company: 'CloudPulse Systems',
    location: 'Pune',
    type: 'Full-Time',
    category: 'Software Development',
  },
  {
    id: 'job-3',
    title: 'Data Analyst Trainee',
    company: 'FinEdge Analytics',
    location: 'Hyderabad',
    type: 'Full-Time',
    category: 'Data & Analytics',
  },
]

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Register Your Account',
    description: 'Create a student demo account in seconds using your college email.',
    icon: UserPlus,
  },
  {
    step: '02',
    title: 'Complete Student Profile',
    description: 'Add your course, department, graduation year, and technical skills.',
    icon: ClipboardCheck,
  },
  {
    step: '03',
    title: 'Search & Apply for Jobs',
    description: 'Filter campus opportunities by category, company, or role and apply in one click.',
    icon: Search,
  },
  {
    step: '04',
    title: 'Track Application Status',
    description: 'Monitor whether each application is Pending, Accepted, or Rejected.',
    icon: CheckCircle2,
  },
]

/**
 * CampusConnect Home page with Hero, About overview, Featured Jobs, and How It Works.
 */
function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-badge">College Placement Management Portal</span>
            <h1>
              Launch Your Campus Career with <span>CampusConnect</span>
            </h1>
            <p className="hero-subtitle">
              Discover verified campus placement drives, manage your student profile, apply to top
              companies, and track every application in one clean dashboard.
            </p>
            <div className="hero-actions">
              <Link to="/jobs" className="btn btn-primary">
                Browse Open Jobs
                <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="btn btn-outline">
                Student Registration
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <h3>Portal Highlights</h3>
            <div className="hero-stats">
              <div className="stat-box">
                <strong>8+</strong>
                <span>Active Sample Drives</span>
              </div>
              <div className="stat-box">
                <strong>3</strong>
                <span>Status Stages</span>
              </div>
              <div className="stat-box">
                <strong>1-Click</strong>
                <span>Job Applications</span>
              </div>
              <div className="stat-box">
                <strong>100%</strong>
                <span>Browser LocalStorage</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Overview Section */}
      <section className="section section-light">
        <div className="container about-strip">
          <div>
            <span className="section-tag">About CampusConnect</span>
            <h2>Built to Simplify Campus Placements</h2>
            <p>
              CampusConnect replaces scattered spreadsheets and notice boards with a single,
              easy-to-use portal for both students and placement coordinators.
            </p>
          </div>
          <Link to="/about" className="btn btn-outline">
            Learn More About Portal
          </Link>
        </div>
      </section>

      {/* Featured Opportunities Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Featured Opportunities</span>
              <h2>Latest Campus Openings</h2>
            </div>
            <Link to="/jobs" className="text-link">
              View all jobs <ArrowRight size={16} />
            </Link>
          </div>

          <div className="card-grid three-col">
            {FEATURED_JOBS.map((job) => (
              <article key={job.id} className="feature-job-card">
                <span className="job-pill">{job.type}</span>
                <h3>{job.title}</h3>
                <p className="job-company">
                  <Building2 size={16} />
                  {job.company}
                </p>
                <p className="job-meta">
                  <MapPin size={16} />
                  {job.location}
                </p>
                <div className="job-card-footer">
                  <span className="job-category">{job.category}</span>
                  <Link to="/jobs" className="text-link">
                    Explore <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">Simple Workflow</span>
            <h2>How CampusConnect Works</h2>
            <p className="section-subtext">
              Four straightforward steps from registration to tracking your placement results.
            </p>
          </div>

          <div className="card-grid four-col">
            {HOW_IT_WORKS_STEPS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.step} className="step-card">
                  <div className="step-top">
                    <span className="step-icon">
                      <Icon size={20} />
                    </span>
                    <span className="step-num">{item.step}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
