import { Link } from 'react-router-dom'
import { GraduationCap, Mail, MapPin } from 'lucide-react'

/**
 * Reusable footer displaying CampusConnect navigation links and demo portal info.
 */
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-title">
            <GraduationCap size={22} />
            <span>CampusConnect</span>
          </div>
          <p className="footer-desc">
            A beginner-friendly college placement portal connecting students with campus career
            opportunities using local browser storage for demonstration.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Job Listings</Link></li>
            <li><Link to="/about">About Portal</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Portals</h4>
          <ul>
            <li><Link to="/login">Student Login</Link></li>
            <li><Link to="/register">Student Register</Link></li>
            <li><Link to="/student/dashboard">Student Dashboard</Link></li>
            <li><Link to="/admin/dashboard">Demo Admin</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Placement Cell (Demo)</h4>
          <ul className="footer-contact">
            <li>
              <Mail size={16} />
              <span>placement@campusconnect.demo</span>
            </li>
            <li>
              <MapPin size={16} />
              <span>Block A, Training &amp; Placement Cell</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} CampusConnect. Semester 3 Frontend Demo Project.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
