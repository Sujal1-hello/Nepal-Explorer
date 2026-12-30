import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertCircle, Lock, Mail } from 'lucide-react'
import AuthPanel from '../components/AuthPanel'
import { useAuth } from '../context/useAuth'

// Simple email check using a basic regular expression
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Split-layout Login page (WBS 1.3.1.1)
export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')

  // Validate form fields and return an object of error messages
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

  function handleSubmit(event) {
    event.preventDefault()
    setAuthError('')

    const validationErrors = validateForm()
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      return
    }

    try {
      const loggedInUser = login(email, password)
      const previousPath = location.state?.from?.pathname

      // Redirect admin to /admin by default, other users to Home or previous page
      if (previousPath && (loggedInUser.role === 'admin' || !previousPath.startsWith('/admin'))) {
        navigate(previousPath, { replace: true })
      } else if (loggedInUser.role === 'admin') {
        navigate('/admin', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } catch (error) {
      setAuthError(error.message)
    }
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left branding column */}
        <AuthPanel
          title="Welcome back to Nepal Explorer"
          subtitle="Sign in to continue planning your Himalayan adventure or managing platform content."
        />

        {/* Right form column */}
        <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B3A5C] mb-1">
              Login
            </h1>
            <p className="text-sm text-[#1F2933]/75">
              Enter your email and password to access your account.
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
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.email ? 'border-[#C8102E]' : 'border-gray-300'
                  }`}
                />
              </div>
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
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className={`w-full pl-10 pr-3.5 py-2.5 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.password ? 'border-[#C8102E]' : 'border-gray-300'
                  }`}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-[#C8102E] hover:bg-[#a60d26] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-[#1F2933]/80">
            New to Nepal Explorer?{' '}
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
