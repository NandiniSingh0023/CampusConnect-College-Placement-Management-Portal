import { Link } from 'react-router-dom'
import { ArrowLeft, FileQuestion } from 'lucide-react'

/**
 * Fallback 404 page displayed for unknown routes.
 */
function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container">
        <div className="not-found-card">
          <span className="step-icon" style={{ margin: '0 auto 1rem' }}>
            <FileQuestion size={24} />
          </span>
          <p className="not-found-code">404</p>
          <h1>Page Not Found</h1>
          <p className="not-found-text">
            The page you are looking for does not exist or may have been moved.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
