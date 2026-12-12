import { createContext, useContext, useState } from 'react'
import {
  getApplications,
  getJobs,
  getProfiles,
  resetAllDemoData,
  saveApplications,
  saveJobs,
  saveProfiles,
} from '../utils/storage'

const PlacementContext = createContext(null)

/**
 * Provides shared job listings, student profiles, and job applications
 * persisted in browser LocalStorage.
 */
export function PlacementProvider({ children }) {
  const [jobs, setJobs] = useState(() => getJobs())
  const [applications, setApplications] = useState(() => getApplications())
  const [profiles, setProfiles] = useState(() => getProfiles())

  const saveStudentProfile = (userId, profileData) => {
    const updated = {
      ...profiles,
      [userId]: profileData,
    }
    saveProfiles(updated)
    setProfiles(updated)
  }

  const addJob = (jobInput) => {
    const newJob = {
      id: `job-${Date.now()}`,
      ...jobInput,
      createdAt: new Date().toISOString().slice(0, 10),
    }
    const updatedJobs = [newJob, ...jobs]
    saveJobs(updatedJobs)
    setJobs(updatedJobs)
    return newJob
  }

  const updateJob = (jobId, jobUpdates) => {
    const updatedJobs = jobs.map((job) =>
      job.id === jobId ? { ...job, ...jobUpdates } : job
    )
    saveJobs(updatedJobs)
    setJobs(updatedJobs)
  }

  const deleteJob = (jobId) => {
    const updatedJobs = jobs.filter((job) => job.id !== jobId)
    saveJobs(updatedJobs)
    setJobs(updatedJobs)
  }

  const hasAppliedToJob = (jobId, studentId) => {
    if (!studentId) return false
    return applications.some(
      (app) => app.jobId === jobId && app.studentId === studentId
    )
  }

  const applyToJob = (job, student) => {
    if (hasAppliedToJob(job.id, student.id)) {
      return { ok: false, message: 'You have already applied for this job.' }
    }

    const newApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      studentId: student.id,
      studentName: student.name,
      studentEmail: student.email,
      jobTitle: job.title,
      company: job.company,
      appliedDate: new Date().toISOString().slice(0, 10),
      status: 'Pending',
    }

    const updatedApplications = [newApplication, ...applications]
    saveApplications(updatedApplications)
    setApplications(updatedApplications)
    return { ok: true, application: newApplication }
  }

  const updateApplicationStatus = (applicationId, newStatus) => {
    const updatedApplications = applications.map((app) =>
      app.id === applicationId ? { ...app, status: newStatus } : app
    )
    saveApplications(updatedApplications)
    setApplications(updatedApplications)
  }

  const handleResetDemoData = () => {
    resetAllDemoData()
    setJobs(getJobs())
    setApplications(getApplications())
    setProfiles(getProfiles())
  }

  const value = {
    jobs,
    applications,
    profiles,
    saveStudentProfile,
    addJob,
    updateJob,
    deleteJob,
    hasAppliedToJob,
    applyToJob,
    updateApplicationStatus,
    resetDemoData: handleResetDemoData,
  }

  return <PlacementContext.Provider value={value}>{children}</PlacementContext.Provider>
}

export function usePlacement() {
  const context = useContext(PlacementContext)
  if (!context) {
    throw new Error('usePlacement must be used inside a PlacementProvider')
  }
  return context
}
