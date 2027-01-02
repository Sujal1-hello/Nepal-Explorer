import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'
import AuthPanel from '../components/AuthPanel'
import { useAuth } from '../context/useAuth'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Split-layout Login page matching Stitch UI (WBS 1.3.1.1)
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function validateForm() {
    const nextErrors = {}
    if (!email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!password) {
      nextErrors.password = 'Password is required.'
    }
    return nextErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setAuthError('')

    const validationErrors = validateForm()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    setSubmitting(true)
    try {
      const loggedInUser = await login(email, password, rememberMe)
      const previousPath = location.state?.from?.pathname

      if (
        previousPath &&
        (loggedInUser.role === 'admin' || !previousPath.startsWith('/admin'))
      ) {
        navigate(previousPath, { replace: true })
      } else if (loggedInUser.role === 'admin') {
        navigate('/admin', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } catch (error) {
      setAuthError(error.message || 'Unable to sign in right now.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Left photo card */}
        <AuthPanel />

        {/* Right white form card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-10 flex flex-col justify-center">
          {/* Login / Register pill switcher */}
          <div className="grid grid-cols-2 p-1 rounded-lg bg-[#F7F5F0] border border-gray-200 mb-8">
            <span className="py-2 text-center text-sm font-semibold rounded-md bg-white text-[#1B3A5C] shadow-sm">
              Login
            </span>
            <Link
              to="/register"
              className="py-2 text-center text-sm font-medium text-[#1F2933]/75 hover:text-[#1B3A5C] transition-colors"
            >
              Register
            </Link>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B3A5C] mb-1.5">
              Welcome back
            </h1>
            <p className="text-sm text-[#1F2933]/75 leading-relaxed">
              Sign in to access your saved destinations, pre-travel checklists,
              and verified guide messages.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 p-3.5 rounded-lg bg-[#C8102E]/10 border border-[#C8102E]/30 text-sm text-[#C8102E]"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium text-[#1F2933] mb-1.5"
              >
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                  errors.email ? 'border-[#C8102E]' : 'border-gray-200'
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-medium text-[#1F2933] mb-1.5"
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                  errors.password ? 'border-[#C8102E]' : 'border-gray-200'
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.password}</p>
              )}
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="inline-flex items-center gap-2 text-[#1F2933] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-[#1B3A5C] focus:ring-[#1B3A5C]"
                />
                <span>Remember me</span>
              </label>
              <span className="text-[#1B3A5C]/75">
                Contact support if locked out
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg bg-[#C8102E] hover:bg-[#a60d26] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {submitting ? 'Signing in...' : 'Login'}
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-[#1F2933]/80">
            New here?{' '}
            <Link
              to="/register"
              className="font-semibold text-[#1B3A5C] hover:text-[#C8102E] transition-colors"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
