import { NavLink } from 'react-router-dom'

/**
 * Shared dashboard layout providing a clean responsive sidebar and main content pane.
 */
function DashboardLayout({ roleLabel, userLabel, navItems, footerSlot, children }) {
  return (
    <div className="dashboard-shell">
      <div className="container dashboard-grid">
        <aside className="dashboard-sidebar" aria-label={`${roleLabel} navigation`}>
          <div className="sidebar-header">
            <span className="sidebar-role-badge">{roleLabel}</span>
            {userLabel && <p className="sidebar-user">{userLabel}</p>}
          </div>

          <nav className="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive ? 'sidebar-link active' : 'sidebar-link'
                  }
                >
                  {Icon && <Icon size={18} />}
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          {footerSlot && <div className="sidebar-footer">{footerSlot}</div>}
        </aside>

        <div className="dashboard-main">{children}</div>
      </div>
    </div>
  )
}

export default DashboardLayout
