import { Link } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react'

const ALERT_META = {
  success: { className: 'alert alert-success', Icon: CheckCircle2 },
  warning: { className: 'alert alert-warning', Icon: AlertTriangle },
  info: { className: 'alert alert-info', Icon: Info },
}

/**
 * Reusable feedback banner shown after a student attempts to apply for a job.
 */
function ApplyFeedbackAlert({ feedback, onDismiss }) {
  if (!feedback) return null

  const { className, Icon } = ALERT_META[feedback.type] || ALERT_META.info

  return (
    <div
      className={className}
      style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
        <Icon size={18} />
        <span>{feedback.message}</span>
        {feedback.requiresLogin && (
          <Link to="/login" className="text-link">
            Sign In Now
          </Link>
        )}
        {feedback.showApplicationsLink && (
          <Link to="/student/applications" className="text-link">
            View My Applications
          </Link>
        )}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
          style={{
            background: 'none',
            border: 'none',
            color: 'inherit',
            cursor: 'pointer',
            display: 'inline-flex',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  )
}

export default ApplyFeedbackAlert
