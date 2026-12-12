import { useState } from 'react'
import { CheckCircle2, Edit3, Save, UserCheck } from 'lucide-react'
import StudentSidebarLayout from '../components/StudentSidebarLayout'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../context/AuthContext'
import { usePlacement } from '../context/PlacementContext'

/**
 * Student Profile page allowing students to view, edit, and save academic
 * and contact details in browser LocalStorage.
 */
function StudentProfile() {
  const { currentUser, updateCurrentUserName } = useAuth()
  const { profiles, saveStudentProfile } = usePlacement()

  const existingProfile = profiles[currentUser?.id] || {}

  const [formData, setFormData] = useState({
    name: existingProfile.name || currentUser?.name || '',
    email: existingProfile.email || currentUser?.email || '',
    phone: existingProfile.phone || '',
    college: existingProfile.college || '',
    course: existingProfile.course || '',
    department: existingProfile.department || '',
    skills: existingProfile.skills || '',
    graduationYear: existingProfile.graduationYear || '',
  })

  const [isEditing, setIsEditing] = useState(!existingProfile.college)
  const [errors, setErrors] = useState({})
  const [savedNotice, setSavedNotice] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSavedNotice(false)
  }

  const validate = () => {
    const nextErrors = {}
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) nextErrors.name = 'Full name is required.'
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.'
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.'
    }

    if (!formData.college.trim()) nextErrors.college = 'College name is required.'
    if (!formData.course.trim()) nextErrors.course = 'Course is required.'
    if (!formData.department.trim()) nextErrors.department = 'Department is required.'
    if (!formData.skills.trim()) nextErrors.skills = 'Add at least one skill (comma-separated).'

    if (!formData.graduationYear.trim()) {
      nextErrors.graduationYear = 'Graduation year is required.'
    } else if (!/^(20\d{2})$/.test(formData.graduationYear.trim())) {
      nextErrors.graduationYear = 'Enter a valid 4-digit year (e.g. 2027).'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const cleanedProfile = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      college: formData.college.trim(),
      course: formData.course.trim(),
      department: formData.department.trim(),
      skills: formData.skills.trim(),
      graduationYear: formData.graduationYear.trim(),
    }

    saveStudentProfile(currentUser.id, cleanedProfile)
    updateCurrentUserName(cleanedProfile.name)
    setFormData(cleanedProfile)
    setIsEditing(false)
    setSavedNotice(true)
  }

  const skillList = formData.skills
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

  return (
    <StudentSidebarLayout>
      <PageHeader
        tag="Student Profile"
        title="My Academic & Placement Profile"
        subtitle="Keep your personal, academic, and skill details updated in browser LocalStorage."
        action={
          !isEditing && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setIsEditing(true)
                setSavedNotice(false)
              }}
            >
              <Edit3 size={16} />
              Edit Profile
            </button>
          )
        }
      />

      {savedNotice && (
        <div className="alert alert-success">
          <CheckCircle2 size={18} />
          <span>Profile updated and saved to browser LocalStorage!</span>
        </div>
      )}

      <div className="panel-card">
        <div className="profile-banner-row">
          <span className="stat-card-icon">
            <UserCheck size={22} />
          </span>
          <div>
            <h3>{formData.name || currentUser?.name}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
              {formData.course && formData.department
                ? `${formData.course} — ${formData.department}`
                : 'Complete your academic details below'}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="profile-name" className="form-label">
                Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-email" className="form-label">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-phone" className="form-label">
                Phone Number
              </label>
              <input
                id="profile-phone"
                type="tel"
                name="phone"
                className="form-input"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-college" className="form-label">
                College Name
              </label>
              <input
                id="profile-college"
                type="text"
                name="college"
                className="form-input"
                placeholder="e.g. ABC Institute of Technology"
                value={formData.college}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.college && <span className="form-error">{errors.college}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-course" className="form-label">
                Course
              </label>
              <input
                id="profile-course"
                type="text"
                name="course"
                className="form-input"
                placeholder="e.g. B.Tech, BCA, MCA"
                value={formData.course}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.course && <span className="form-error">{errors.course}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-department" className="form-label">
                Department
              </label>
              <input
                id="profile-department"
                type="text"
                name="department"
                className="form-input"
                placeholder="e.g. Computer Science"
                value={formData.department}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.department && <span className="form-error">{errors.department}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="profile-year" className="form-label">
                Graduation Year
              </label>
              <input
                id="profile-year"
                type="text"
                name="graduationYear"
                className="form-input"
                placeholder="e.g. 2027"
                value={formData.graduationYear}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.graduationYear && (
                <span className="form-error">{errors.graduationYear}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="profile-skills" className="form-label">
                Skills (comma-separated)
              </label>
              <input
                id="profile-skills"
                type="text"
                name="skills"
                className="form-input"
                placeholder="e.g. React, JavaScript, SQL, Git"
                value={formData.skills}
                onChange={handleChange}
                disabled={!isEditing}
              />
              {errors.skills && <span className="form-error">{errors.skills}</span>}
            </div>
          </div>

          {skillList.length > 0 && (
            <div style={{ marginBottom: '1.25rem' }}>
              <p className="form-label" style={{ marginBottom: '0.45rem' }}>
                Skills Preview
              </p>
              <div className="skill-tags">
                {skillList.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {isEditing && (
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">
                <Save size={16} />
                Save Profile
              </button>
              {existingProfile.college && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setFormData({
                      name: existingProfile.name || currentUser?.name || '',
                      email: existingProfile.email || currentUser?.email || '',
                      phone: existingProfile.phone || '',
                      college: existingProfile.college || '',
                      course: existingProfile.course || '',
                      department: existingProfile.department || '',
                      skills: existingProfile.skills || '',
                      graduationYear: existingProfile.graduationYear || '',
                    })
                    setErrors({})
                    setIsEditing(false)
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </StudentSidebarLayout>
  )
}

export default StudentProfile
