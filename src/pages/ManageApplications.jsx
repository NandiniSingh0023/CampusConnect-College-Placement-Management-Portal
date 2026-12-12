import { useState } from 'react'
import { CheckCircle2, ClipboardList, ShieldAlert } from 'lucide-react'
import AdminSidebarLayout from '../components/AdminSidebarLayout'
import PageHeader from '../components/PageHeader'
import StatusBadge from '../components/StatusBadge'
import { usePlacement } from '../context/PlacementContext'

const STATUS_OPTIONS = ['Pending', 'Accepted', 'Rejected']
const FILTER_TABS = ['All', ...STATUS_OPTIONS]

/**
 * Demo Admin page for viewing student job applications and updating statuses.
 */
function ManageApplications() {
  const { applications, updateApplicationStatus } = usePlacement()
  const [statusFilter, setStatusFilter] = useState('All')
  const [statusNotice, setStatusNotice] = useState('')

  const filteredApplications =
    statusFilter === 'All'
      ? applications
      : applications.filter((app) => app.status === statusFilter)

  const handleStatusChange = (app, nextStatus) => {
    updateApplicationStatus(app.id, nextStatus)
    setStatusNotice(
      `Updated "${app.jobTitle}" application for ${app.studentName} to ${nextStatus}.`
    )
  }

  return (
    <AdminSidebarLayout>
      <PageHeader
        tag="Demo Admin"
        title="Manage Student Applications"
        subtitle="Review incoming student applications and update their status in LocalStorage."
      />

      <div className="alert alert-info">
        <ShieldAlert size={18} />
        <span>
          <strong>Demonstration Mode:</strong> Status updates immediately reflect in the
          student&apos;s My Applications view and persist in browser LocalStorage.
        </span>
      </div>

      {statusNotice && (
        <div className="alert alert-success">
          <CheckCircle2 size={18} />
          <span>{statusNotice}</span>
        </div>
      )}

      <div className="filter-tabs" role="tablist" aria-label="Filter applications by status">
        {FILTER_TABS.map((tab) => (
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
        <div className="panel-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <ClipboardList size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
          <h3>No Applications Found</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.35rem' }}>
            {statusFilter === 'All'
              ? 'No student applications have been submitted yet.'
              : `No applications currently marked as ${statusFilter}.`}
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Job Role</th>
                <th>Company</th>
                <th>Applied Date</th>
                <th>Current Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((app) => (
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
                  <td>
                    <select
                      className="form-select"
                      aria-label={`Change status for ${app.studentName} - ${app.jobTitle}`}
                      value={app.status}
                      onChange={(e) => handleStatusChange(app, e.target.value)}
                      style={{ minWidth: '130px', padding: '0.45rem 0.65rem' }}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminSidebarLayout>
  )
}

export default ManageApplications
