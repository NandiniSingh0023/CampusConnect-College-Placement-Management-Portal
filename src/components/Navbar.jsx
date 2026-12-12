import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.svg'

/**
 * Top navigation bar for CampusConnect with responsive mobile menu.
 */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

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

          <div className="navbar-actions">
            <Link to="/login" className="btn btn-outline btn-sm" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
              Register
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
