import { useState } from 'react'
import { Save, X } from 'lucide-react'
import { JOB_CATEGORIES } from '../data/sampleJobs'

const JOB_TYPES = ['Full-Time', 'Internship', 'Part-Time']

/**
 * Reusable form used by the Demo Admin to add a new job listing or edit an existing one.
 */
function JobForm({ initialJob = null, onSave, onCancel }) {
  const isEditMode = Boolean(initialJob)

  const [formData, setFormData] = useState({
    title: initialJob?.title || '',
    company: initialJob?.company || '',
    category: initialJob?.category || JOB_CATEGORIES[0],
    type: initialJob?.type || 'Full-Time',
    location: initialJob?.location || '',
    deadline: initialJob?.deadline || '',
    skills: Array.isArray(initialJob?.skills) ? initialJob.skills.join(', ') : '',
    description: initialJob?.description || '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.title.trim()) nextErrors.title = 'Job title is required.'
    if (!formData.company.trim()) nextErrors.company = 'Company name is required.'
    if (!formData.category.trim()) nextErrors.category = 'Job category is required.'
    if (!formData.location.trim()) nextErrors.location = 'Location is required.'
    if (!formData.deadline) nextErrors.deadline = 'Application deadline is required.'
    if (!formData.skills.trim()) nextErrors.skills = 'Enter at least one required skill.'
    if (!formData.description.trim() || formData.description.trim().length < 15) {
      nextErrors.description = 'Description must be at least 15 characters.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const skillsArray = formData.skills
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean)

    onSave({
      title: formData.title.trim(),
      company: formData.company.trim(),
      category: formData.category,
      type: formData.type,
      location: formData.location.trim(),
      deadline: formData.deadline,
      skills: skillsArray,
      description: formData.description.trim(),
    })
  }

  return (
    <div className="panel-card" style={{ marginBottom: '1.5rem' }}>
      <div className="section-header" style={{ marginBottom: '1.25rem' }}>
        <div>
          <h2>{isEditMode ? 'Edit Job Listing' : 'Add New Job Listing'}</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            {isEditMode
              ? 'Update job details below and save changes.'
              : 'Fill out the details to publish a new campus placement opportunity.'}
          </p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
          <X size={16} />
          Close
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="job-title" className="form-label">
              Job Title
            </label>
            <input
              id="job-title"
              type="text"
              name="title"
              className="form-input"
              placeholder="e.g. Frontend Developer Intern"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="job-company" className="form-label">
              Company Name
            </label>
            <input
              id="job-company"
              type="text"
              name="company"
              className="form-input"
              placeholder="e.g. TechNova Solutions"
              value={formData.company}
              onChange={handleChange}
            />
            {errors.company && <span className="form-error">{errors.company}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="job-category" className="form-label">
              Job Category
            </label>
            <select
              id="job-category"
              name="category"
              className="form-select"
              value={formData.category}
              onChange={handleChange}
            >
              {JOB_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <span className="form-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="job-type" className="form-label">
              Job Type
            </label>
            <select
              id="job-type"
              name="type"
              className="form-select"
              value={formData.type}
              onChange={handleChange}
            >
              {JOB_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="job-location" className="form-label">
              Location
            </label>
            <input
              id="job-location"
              type="text"
              name="location"
              className="form-input"
              placeholder="e.g. Bengaluru (Hybrid) or Remote"
              value={formData.location}
              onChange={handleChange}
            />
            {errors.location && <span className="form-error">{errors.location}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="job-deadline" className="form-label">
              Application Deadline
            </label>
            <input
              id="job-deadline"
              type="date"
              name="deadline"
              className="form-input"
              value={formData.deadline}
              onChange={handleChange}
            />
            {errors.deadline && <span className="form-error">{errors.deadline}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="job-skills" className="form-label">
            Required Skills (comma-separated)
          </label>
          <input
            id="job-skills"
            type="text"
            name="skills"
            className="form-input"
            placeholder="e.g. React, JavaScript, HTML5, CSS3"
            value={formData.skills}
            onChange={handleChange}
          />
          {errors.skills && <span className="form-error">{errors.skills}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="job-description" className="form-label">
            Job Description
          </label>
          <textarea
            id="job-description"
            name="description"
            className="form-textarea"
            placeholder="Describe responsibilities, eligibility, and learning outcomes..."
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && <span className="form-error">{errors.description}</span>}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="submit" className="btn btn-primary">
            <Save size={16} />
            {isEditMode ? 'Update Job' : 'Publish Job'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default JobForm
