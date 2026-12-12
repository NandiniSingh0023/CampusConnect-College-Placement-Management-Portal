import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, CheckCircle2, Clock, FileText } from 'lucide-react'
import StudentSidebarLayout from '../components/StudentSidebarLayout'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import { useAuth } from '../context/AuthContext'
import { usePlacement } from '../context/PlacementContext'

const STATUS_TABS = ['All', 'Pending', 'Accepted', 'Rejected']

/**
 * My Applications page displaying a student's submitted job applications
 * and their current statuses (Pending, Accepted, Rejected).
 */
function MyApplications() {
  const { currentUser } = useAuth()
  const { applications } = usePlacement()
  const [statusFilter, setStatusFilter] = useState('All')

  const studentApplications = applications.filter(
    (app) => app.studentId === currentUser?.id
  )

  const filteredApplications =
    statusFilter === 'All'
      ? studentApplications
      : studentApplications.filter((app) => app.status === statusFilter)

  const pendingCount = studentApplications.filter((app) => app.status === 'Pending').length
  const acceptedCount = studentApplications.filter((app) => app.status === 'Accepted').length

  return (
    <StudentSidebarLayout>
      <PageHeader
        tag="Application Tracking"
        title="My Applications"
        subtitle="Track the status of every campus job you have applied to."
        action={
          <Link to="/jobs" className="btn btn-primary btn-sm">
            <Briefcase size={16} />
            Browse More Jobs
          </Link>
        }
      />

      <div className="stat-grid">
        <div className="stat-card">
          <div>
            <p className="stat-card-label">Total Applied</p>
            <p className="stat-card-value">{studentApplications.length}</p>
          </div>
          <span className="stat-card-icon">
            <FileText size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Pending</p>
            <p className="stat-card-value">{pendingCount}</p>
          </div>
          <span className="stat-card-icon">
            <Clock size={22} />
          </span>
        </div>

        <div className="stat-card">
          <div>
            <p className="stat-card-label">Accepted</p>
            <p className="stat-card-value">{acceptedCount}</p>
          </div>
          <span className="stat-card-icon">
            <CheckCircle2 size={22} />
          </span>
        </div>
      </div>

      {studentApplications.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <FileText size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
          <h3>No Applications Yet</h3>
          <p style={{ color: 'var(--color-text-muted)', margin: '0.35rem 0 1.15rem' }}>
            You haven&apos;t applied to any campus job opportunities yet.
          </p>
          <Link to="/jobs" className="btn btn-primary btn-sm">
            Explore Open Jobs
          </Link>
        </div>
      ) : (
        <>
          <div className="filter-tabs" role="tablist" aria-label="Filter applications by status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={statusFilter === tab}
                className={statusFilter === tab ? 'filter-tab active' : 'filter-tab'}
                onClick={() => setStatusFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredApplications.length === 0 ? (
            <div className="panel-card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: 'var(--color-text-muted)' }}>
                No applications with status <strong>{statusFilter}</strong>.
              </p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Company Name</th>
                    <th>Application Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredApplications.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <Link to={`/jobs/${app.jobId}`} className="text-link">
                          {app.jobTitle}
                        </Link>
                      </td>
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
        </>
      )}
    </StudentSidebarLayout>
  )
}

export default MyApplications
