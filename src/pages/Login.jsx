import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, LogIn, ShieldAlert } from 'lucide-react'
import ResetDemoButton from '../components/ResetDemoButton'
import { useAuth } from '../context/AuthContext'
import { DEMO_ADMIN_ACCOUNT, DEMO_STUDENT_ACCOUNT } from '../data/demoUsers'

/**
 * Login page supporting both demo student and demo admin accounts via LocalStorage.
 */
function Login() {
  const { isAuthenticated, isAdmin, loginUser } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  if (isAuthenticated) {
    return <Navigate to={isAdmin ? '/admin/dashboard' : '/student/dashboard'} replace />
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitError('')
  }

  const fillDemoAccount = (account) => {
    setFormData({ email: account.email, password: account.password })
    setErrors({})
    setSubmitError('')
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    }
    if (!formData.password) {
      nextErrors.password = 'Password is required.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const result = loginUser(formData)
    if (!result.ok) {
      setSubmitError(result.message)
      return
    }

    navigate(result.user.role === 'admin' ? '/admin/dashboard' : '/student/dashboard')
  }

  return (
    <section className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="auth-header">
            <span className="section-tag">Demo Portal Login</span>
            <h1>Sign In to CampusConnect</h1>
            <p>Access your Student Dashboard or Demo Admin placement workspace.</p>
          </div>

          <div className="alert alert-info">
            <ShieldAlert size={18} />
            <span>
              <strong>Demonstration-Only Authentication:</strong> Uses browser LocalStorage only.
              Do not treat frontend role checks as secure real-world authorization.
            </span>
          </div>

          {submitError && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email" className="form-label">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password" className="form-label">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.password && <span className="form-error">{errors.password}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <LogIn size={18} />
              Sign In
            </button>
          </form>

          <div
            style={{
              marginTop: '1.5rem',
              padding: '1rem',
              backgroundColor: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              fontSize: '0.85rem',
            }}
          >
            <p style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Quick Demo Credentials</p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
              Student: <code>{DEMO_STUDENT_ACCOUNT.email}</code> /{' '}
              <code>{DEMO_STUDENT_ACCOUNT.password}</code>
            </p>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>
              Admin (Demo): <code>{DEMO_ADMIN_ACCOUNT.email}</code> /{' '}
              <code>{DEMO_ADMIN_ACCOUNT.password}</code>
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fillDemoAccount(DEMO_STUDENT_ACCOUNT)}
              >
                Use Demo Student
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fillDemoAccount(DEMO_ADMIN_ACCOUNT)}
              >
                Use Demo Admin
              </button>
            </div>

            <div style={{ marginTop: '0.85rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
              <ResetDemoButton />
            </div>
          </div>

          <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.92rem' }}>
            New student?{' '}
            <Link to="/register" className="text-link">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Login
