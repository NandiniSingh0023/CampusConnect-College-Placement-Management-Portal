import { CheckCircle2, Clock, XCircle } from 'lucide-react'

const STATUS_CONFIG = {
  Pending: {
    className: 'status-badge status-pending',
    Icon: Clock,
  },
  Accepted: {
    className: 'status-badge status-accepted',
    Icon: CheckCircle2,
  },
  Rejected: {
    className: 'status-badge status-rejected',
    Icon: XCircle,
  },
}

/**
 * Displays a color-coded status badge for Pending, Accepted, or Rejected applications.
 */
function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending
  const { className, Icon } = config

  return (
    <span className={className}>
      <Icon size={14} />
      {status}
    </span>
  )
}

export default StatusBadge
