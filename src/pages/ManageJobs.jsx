import { useState } from 'react'
import { Briefcase, CheckCircle2, Edit3, Plus, Trash2 } from 'lucide-react'
import AdminSidebarLayout from '../components/AdminSidebarLayout'
import PageHeader from '../components/PageHeader'
import JobForm from '../components/JobForm'
import { usePlacement } from '../context/PlacementContext'

/**
 * Demo Admin page to add new job listings, edit existing ones, and delete jobs.
 */
function ManageJobs() {
  const { jobs, addJob, updateJob, deleteJob } = usePlacement()

  const [showForm, setShowForm] = useState(false)
  const [editingJob, setEditingJob] = useState(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [notice, setNotice] = useState('')

  const openAddForm = () => {
    setEditingJob(null)
    setShowForm(true)
    setNotice('')
  }

  const openEditForm = (job) => {
    setEditingJob(job)
    setShowForm(true)
    setNotice('')
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingJob(null)
  }

  const handleSaveJob = (jobData) => {
    if (editingJob) {
      updateJob(editingJob.id, jobData)
      setNotice(`Updated job listing "${jobData.title}" at ${jobData.company}.`)
    } else {
      addJob(jobData)
      setNotice(`Published new job listing "${jobData.title}" at ${jobData.company}.`)
    }
    closeForm()
  }

  const handleDeleteJob = (job) => {
    deleteJob(job.id)
    setConfirmDeleteId(null)
    if (editingJob?.id === job.id) {
      closeForm()
    }
    setNotice(`Deleted job listing "${job.title}".`)
  }

  return (
    <AdminSidebarLayout>
      <PageHeader
        tag="Demo Admin"
        title="Manage Job Listings"
        subtitle={`Currently managing ${jobs.length} campus placement opportunities in LocalStorage.`}
        action={
          !showForm && (
            <button type="button" className="btn btn-primary btn-sm" onClick={openAddForm}>
              <Plus size={16} />
              Add New Job
            </button>
          )
        }
      />

      {notice && (
        <div className="alert alert-success">
          <CheckCircle2 size={18} />
          <span>{notice}</span>
        </div>
      )}

      {showForm && (
        <JobForm
          key={editingJob ? editingJob.id : 'new-job'}
          initialJob={editingJob}
          onSave={handleSaveJob}
          onCancel={closeForm}
        />
      )}

      {jobs.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <Briefcase size={32} style={{ color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
          <h3>No Job Listings Available</h3>
          <p style={{ color: 'var(--color-text-muted)', margin: '0.35rem 0 1.15rem' }}>
            Click &quot;Add New Job&quot; to publish a new campus opportunity.
          </p>
          {!showForm && (
            <button type="button" className="btn btn-primary btn-sm" onClick={openAddForm}>
              <Plus size={16} />
              Add New Job
            </button>
          )}
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Category</th>
                <th>Type</th>
                <th>Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td>
                    <strong>{job.title}</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {job.location}
                    </div>
                  </td>
                  <td>{job.company}</td>
                  <td>{job.category}</td>
                  <td>
                    <span className="job-pill">{job.type}</span>
                  </td>
                  <td>{job.deadline}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => openEditForm(job)}
                      >
                        <Edit3 size={14} />
                        Edit
                      </button>

                      {confirmDeleteId === job.id ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteJob(job)}
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => setConfirmDeleteId(job.id)}
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      )}
                    </div>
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

export default ManageJobs
