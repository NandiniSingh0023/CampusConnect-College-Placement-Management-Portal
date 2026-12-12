import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, ClipboardList, Clock, ShieldAlert } from 'lucide-react'
import AdminSidebarLayout from '../components/AdminSidebarLayout'
import PageHeader from '../components/PageHeader'
import ResetDemoButton from '../components/ResetDemoButton'
import StatusBadge from '../components/StatusBadge'
import { usePlacement } from '../context/PlacementContext'

/**
 * Demo Admin Dashboard displaying total jobs, total applications,
 * pending reviews, and recent student applications.
 */
function AdminDashboard() {
  const { jobs, applications } = usePlacement()

  const pendingApplications = applications.filter(
    (app) => app.status === 'Pending'
  ).length

  const recentApplications = applications.slice(0, 5)

  return (
    <AdminSidebarLayout>
      <PageHeader
        tag="Demo Admin Panel"
        title="Placement Coordinator Dashboard"
        subtitle="Manage campus job opportunities and review student applications stored in LocalStorage."
        action={
          <Link to="/admin/jobs" className="btn btn-primary btn-sm">
            Manage Jobs
            <ArrowRight size={16} />
          </Link>
        }
      />

      <div className="alert alert-warning">
        <ShieldAlert size={18} />
        <span>
          <strong>Demo Admin Notice:</strong> This admin workspace uses frontend LocalStorage role
          checks for project demonstration only—not real-world server authorization.
        </span>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <div>
            <p className="stat-card-label">Total Jobs</p>
            <p className="stat-card-value">{jobs.length}</p>
          </div>
          <span className="stat-card-icon">
            <Briefcase size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Total Applications</p>
            <p className="stat-card-value">{applications.length}</p>
          </div>
          <span className="stat-card-icon">
            <ClipboardList size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Pending Review</p>
            <p className="stat-card-value">{pendingApplications}</p>
          </div>
          <span className="stat-card-icon">
            <Clock size={22} />
          </span>
        </div>
      </div>

      <div className="panel-card" style={{ marginBottom: '1.5rem' }}>
        <div className="section-header" style={{ marginBottom: '1.25rem' }}>
          <div>
            <h2>Recent Student Applications</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              Latest applications submitted by students across campus drives.
            </p>
          </div>
          <Link to="/admin/applications" className="text-link">
            Manage all <ArrowRight size={15} />
          </Link>
        </div>

        {recentApplications.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)' }}>No student applications yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Applied Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentApplications.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <strong>{app.studentName}</strong>
                      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                        {app.studentEmail}
                      </div>
                    </td>
                    <td>{app.jobTitle}</td>
                    <td>{app.company}</td>
                    <td>{app.appliedDate}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="panel-card quick-links-card">
        <div>
          <h3>Quick Coordinator Actions</h3>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Post new campus openings or update student application statuses.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/admin/jobs" className="btn btn-primary btn-sm">
            Add / Edit Jobs
          </Link>
          <Link to="/admin/applications" className="btn btn-outline btn-sm">
            Review Applications
          </Link>
          <ResetDemoButton />
        </div>
      </div>
    </AdminSidebarLayout>
  )
}

export default AdminDashboard
