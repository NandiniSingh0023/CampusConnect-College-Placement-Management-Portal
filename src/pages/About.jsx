import { Link } from 'react-router-dom'
import { Database, GraduationCap, ShieldAlert, Users } from 'lucide-react'

/**
 * About page explaining CampusConnect's purpose and frontend-only demo architecture.
 */
function About() {
  return (
    <div className="page-wrapper">
      <section className="page-banner">
        <div className="container">
          <span className="section-tag">About the Portal</span>
          <h1>About CampusConnect</h1>
          <p>
            A Semester 3 frontend college placement portal designed to make campus hiring workflows
            clear, organized, and beginner-friendly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container card-grid three-col">
          <article className="info-card">
            <span className="step-icon">
              <GraduationCap size={20} />
            </span>
            <h3>For Students</h3>
            <p>
              Browse verified campus drives, filter by category, update academic profiles, apply in
              one click, and track application statuses in real time.
            </p>
          </article>

          <article className="info-card">
            <span className="step-icon">
              <Users size={20} />
            </span>
            <h3>For Placement Coordinators</h3>
            <p>
              Manage job listings (add, edit, delete), review student applications, and update
              statuses between Pending, Accepted, and Rejected.
            </p>
          </article>

          <article className="info-card">
            <span className="step-icon">
              <Database size={20} />
            </span>
            <h3>Browser LocalStorage</h3>
            <p>
              Runs 100% in the browser with no external backend or database. Sample data loads
              automatically and persists across page refreshes.
            </p>
          </article>
        </div>

        <div className="container" style={{ marginTop: '2rem' }}>
          <div className="demo-notice">
            <ShieldAlert size={20} />
            <div>
              <strong>Demonstration-Only Portal:</strong> Authentication and role checks in
              CampusConnect use browser LocalStorage for educational demonstration only and are not
              meant as secure production authentication.
            </div>
          </div>

          <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            <Link to="/jobs" className="btn btn-primary">
              Explore Job Listings
            </Link>
            <Link to="/register" className="btn btn-outline">
              Create Student Demo Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
