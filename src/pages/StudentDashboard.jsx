import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Building2, Clock, FileCheck2, MapPin, User } from 'lucide-react'
import StudentSidebarLayout from '../components/StudentSidebarLayout'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/AuthContext'
import { usePlacement } from '../context/PlacementContext'

/**
 * Student Dashboard showing summary statistics and recently added campus jobs.
 */
function StudentDashboard() {
  const { currentUser } = useAuth()
  const { jobs, applications, profiles } = usePlacement()

  const studentProfile = profiles[currentUser?.id]
  const hasCompletedProfile = Boolean(
    studentProfile?.college && studentProfile?.course && studentProfile?.department
  )

  const studentApplications = applications.filter(
    (app) => app.studentId === currentUser?.id
  )
  const pendingCount = studentApplications.filter(
    (app) => app.status === 'Pending'
  ).length

  const recentJobs = jobs.slice(0, 4)

  return (
    <StudentSidebarLayout>
      <PageHeader
        tag="Student Dashboard"
        title={`Welcome back, ${currentUser?.name || 'Student'}!`}
        subtitle="Track your placement progress, explore open campus drives, and keep your profile updated."
        action={
          <Link to="/jobs" className="btn btn-primary btn-sm">
            Browse Open Jobs
            <ArrowRight size={16} />
          </Link>
        }
      />

      <div className="stat-grid">
        <div className="stat-card">
          <div>
            <p className="stat-card-label">Total Available Jobs</p>
            <p className="stat-card-value">{jobs.length}</p>
          </div>
          <span className="stat-card-icon">
            <Briefcase size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Total Applications</p>
            <p className="stat-card-value">{studentApplications.length}</p>
          </div>
          <span className="stat-card-icon">
            <FileCheck2 size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Pending Applications</p>
            <p className="stat-card-value">{pendingCount}</p>
          </div>
          <span className="stat-card-icon">
            <Clock size={22} />
          </span>
        </div>
      </div>

      <div className="panel-card" style={{ marginBottom: '1.5rem' }}>
        <div className="section-header" style={{ marginBottom: '1.25rem' }}>
          <div>
            <h2>Recently Added Jobs</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Latest opportunities posted by the campus placement cell.
            </p>
          </div>
          <Link to="/jobs" className="text-link">
            View all jobs <ArrowRight size={15} />
          </Link>
        </div>

        {recentJobs.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>
            No job listings available right now.
          </p>
        ) : (
          <div className="recent-jobs-list">
            {recentJobs.map((job) => (
              <div key={job.id} className="recent-job-row">
                <div>
                  <div className="recent-job-top">
                    <h3>{job.title}</h3>
                    <span className="job-pill">{job.type}</span>
                  </div>
                  <div className="recent-job-meta">
                    <span>
                      <Building2 size={14} /> {job.company}
                    </span>
                    <span>
                      <MapPin size={14} /> {job.location}
                    </span>
                    <span>Deadline: {job.deadline}</span>
                  </div>
                </div>

                <Link to={`/jobs/${job.id}`} className="btn btn-outline btn-sm">
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="panel-card quick-links-card">
        <div>
          <h3>
            {hasCompletedProfile
              ? `${studentProfile.course} (${studentProfile.department})`
              : 'Keep Your Placement Profile Ready'}
          </h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            {hasCompletedProfile
              ? `${studentProfile.college} • Class of ${studentProfile.graduationYear} • Skills: ${studentProfile.skills}`
              : 'Ensure your college, department, skills, and graduation year are up to date before applying.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/student/profile" className="btn btn-secondary btn-sm">
            <User size={15} />
            {hasCompletedProfile ? 'Update Profile' : 'Complete Profile'}
          </Link>
          <Link to="/student/applications" className="btn btn-outline btn-sm">
            My Applications
          </Link>
        </div>
      </div>
    </StudentSidebarLayout>
  )
}

export default StudentDashboard
