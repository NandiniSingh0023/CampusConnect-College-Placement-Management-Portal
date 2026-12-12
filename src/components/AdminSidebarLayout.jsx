import { useNavigate } from 'react-router-dom'
import { Briefcase, ClipboardList, Eye, LayoutDashboard, LogOut } from 'lucide-react'
import DashboardLayout from './DashboardLayout'
import { useAuth } from '../context/AuthContext'

const ADMIN_NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/jobs', label: 'Manage Jobs', icon: Briefcase },
  { to: '/admin/applications', label: 'Manage Applications', icon: ClipboardList },
  { to: '/jobs', label: 'Public Job Board', icon: Eye },
]

/**
 * Wrapper around DashboardLayout pre-configured for Demo Admin navigation.
 */
function AdminSidebarLayout({ children }) {
  const { currentUser, logoutUser } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <DashboardLayout
      roleLabel="Demo Admin"
      userLabel={currentUser?.name || 'Placement Coordinator'}
      navItems={ADMIN_NAV_ITEMS}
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

export default AdminSidebarLayout
