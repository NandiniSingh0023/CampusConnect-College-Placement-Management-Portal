import { useNavigate } from 'react-router-dom'
import { Briefcase, FileText, LayoutDashboard, LogOut, User } from 'lucide-react'
import DashboardLayout from './DashboardLayout'
import { useAuth } from '../context/AuthContext'

const STUDENT_NAV_ITEMS = [
  { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/student/profile', label: 'Student Profile', icon: User },
  { to: '/jobs', label: 'Browse Jobs', icon: Briefcase },
  { to: '/student/applications', label: 'My Applications', icon: FileText },
]

/**
 * Wrapper around DashboardLayout pre-configured with Student navigation items.
 */
function StudentSidebarLayout({ children }) {
  const { currentUser, logoutUser } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <DashboardLayout
      roleLabel="Student Portal"
      userLabel={currentUser?.name || 'Student'}
      navItems={STUDENT_NAV_ITEMS}
      footerSlot={
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          style={{ width: '100%' }}
          onClick={handleLogout}
        >
          <LogOut size={16} />
          Logout
        </button>
      }
    >
      {children}
    </DashboardLayout>
  )
}

export default StudentSidebarLayout
