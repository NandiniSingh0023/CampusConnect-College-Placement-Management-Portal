import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { usePlacement } from '../context/PlacementContext'

/**
 * Shared hook handling demo student job applications, duplicate prevention,
 * and confirmation/error banner messages.
 */
export function useJobApply() {
  const { currentUser, isAuthenticated, isStudent } = useAuth()
  const { applyToJob, hasAppliedToJob } = usePlacement()
  const [feedback, setFeedback] = useState(null)

  const checkHasApplied = (jobId) => {
    if (!isStudent || !currentUser) return false
    return hasAppliedToJob(jobId, currentUser.id)
  }

  const handleApply = (job) => {
    if (!isAuthenticated) {
      setFeedback({
        type: 'info',
        requiresLogin: true,
        message: 'Please sign in with a student demo account to apply for this job.',
      })
      return
    }

    if (!isStudent) {
      setFeedback({
        type: 'warning',
        requiresLogin: false,
        message:
          'Demo Admin accounts manage listings and cannot apply for jobs. Sign in as a Student to apply.',
      })
      return
    }

    const result = applyToJob(job, currentUser)
    if (!result.ok) {
      setFeedback({
        type: 'warning',
        requiresLogin: false,
        message: result.message,
      })
      return
    }

    setFeedback({
      type: 'success',
      requiresLogin: false,
      showApplicationsLink: true,
      message: `Application submitted for "${job.title}" at ${job.company}!`,
    })
  }

  const clearFeedback = () => setFeedback(null)

  return {
    feedback,
    checkHasApplied,
    handleApply,
    clearFeedback,
  }
}
