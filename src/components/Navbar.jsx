import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, Menu, User, X } from 'lucide-react'
import logo from '../assets/logo.svg'
import { useAuth } from '../context/AuthContext'

/**
 * Top navigation bar for CampusConnect with responsive mobile menu and demo auth actions.
 */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { currentUser, isAuthenticated, isAdmin, logoutUser } = useAuth()
  const navigate = useNavigate()

  const closeMenu = () => setMenuOpen(false)

  const handleLogout = () => {
    logoutUser()
    closeMenu()
    navigate('/login')
  }

  const dashboardPath = isAdmin ? '/admin/dashboard' : '/student/dashboard'

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="CampusConnect logo" className="navbar-logo" />
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/jobs"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            Jobs
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            About
          </NavLink>

          {isAuthenticated && (
            <NavLink
              to={dashboardPath}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                <LayoutDashboard size={16} />
                {isAdmin ? 'Admin Panel' : 'Dashboard'}
              </span>
            </NavLink>
          )}

          <div className="navbar-actions">
            {isAuthenticated ? (
              <>
                <span className="nav-user-pill">
                  <User size={15} />
                  {currentUser.name}
                </span>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
                  <LogOut size={15} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
