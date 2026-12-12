import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Simple client-side route guard for demonstration navigation flow.
 * Note: Frontend route checks are for UX only, not real security.
 */
function ProtectedRoute({ allowedRole, children }) {
  const { isAuthenticated, currentUser } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRole && currentUser.role !== allowedRole) {
    const fallbackPath = currentUser.role === 'admin' ? '/admin/dashboard' : '/student/dashboard'
    return <Navigate to={fallbackPath} replace />
  }

  return children
}

export default ProtectedRoute
