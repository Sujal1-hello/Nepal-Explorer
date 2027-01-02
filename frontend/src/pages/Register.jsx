import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertCircle, Compass, User } from 'lucide-react'
import AuthPanel from '../components/AuthPanel'
import { useAuth } from '../context/useAuth'
import { COUNTRIES } from '../data/mockSeed'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Split-layout Registration page matching Stitch UI (WBS 1.3.1.1)
export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    role: 'tourist',
    name: '',
    email: '',
    country: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [authError, setAuthError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function validateForm() {
    const nextErrors = {}

    if (!formData.role) {
      nextErrors.role = 'Please select a role.'
    }
    if (!formData.name.trim()) {
      nextErrors.name = 'Full name is required.'
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.country) {
      nextErrors.country = 'Please select your country.'
    }
    if (!formData.password) {
      nextErrors.password = 'Password is required.'
    } else if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }
    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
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
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        country: formData.country,
        role: formData.role,
        password: formData.password,
        password_confirmation: formData.confirmPassword,
      })
      navigate('/', { replace: true })
    } catch (error) {
      setAuthError(error.message || 'Unable to create account right now.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Left photo card */}
        <AuthPanel
          quote="“Begin your Nepal journey with verified local guidance and smart preparation.”"
          subtitle="Create a Tourist account to save destinations and checklists, or apply as a Guide to connect with travellers."
        />

        {/* Right white form card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-10 flex flex-col justify-center">
          {/* Login / Register pill switcher */}
          <div className="grid grid-cols-2 p-1 rounded-lg bg-[#F7F5F0] border border-gray-200 mb-6">
            <Link
              to="/login"
              className="py-2 text-center text-sm font-medium text-[#1F2933]/75 hover:text-[#1B3A5C] transition-colors"
            >
              Login
            </Link>
            <span className="py-2 text-center text-sm font-semibold rounded-md bg-white text-[#1B3A5C] shadow-sm">
              Register
            </span>
          </div>

          <div className="mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1B3A5C] mb-1">
              Create account
            </h1>
            <p className="text-sm text-[#1F2933]/75">
              Fill in your details below to get started.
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
            {/* Role selector: Tourist or Guide */}
            <div>
              <span className="block text-sm font-medium text-[#1F2933] mb-1.5">
                I am registering as
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('role', 'tourist')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                    formData.role === 'tourist'
                      ? 'bg-[#1B3A5C] text-white border-[#1B3A5C]'
                      : 'bg-[#F7F5F0] text-[#1F2933] border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Tourist
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('role', 'guide')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                    formData.role === 'guide'
                      ? 'bg-[#1B3A5C] text-white border-[#1B3A5C]'
                      : 'bg-[#F7F5F0] text-[#1F2933] border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  Guide
                </button>
              </div>
              {errors.role && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.role}</p>
              )}
            </div>

            {/* Name */}
            <div>
              <label
                htmlFor="reg-name"
                className="block text-sm font-medium text-[#1F2933] mb-1.5"
              >
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Aarav Shrestha"
                className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                  errors.name ? 'border-[#C8102E]' : 'border-gray-200'
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.name}</p>
              )}
            </div>

            {/* Email & Country */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-[#1F2933] mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.email ? 'border-[#C8102E]' : 'border-gray-200'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#C8102E]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-country"
                  className="block text-sm font-medium text-[#1F2933] mb-1.5"
                >
                  Country
                </label>
                <select
                  id="reg-country"
                  value={formData.country}
                  onChange={(e) => handleChange('country', e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.country ? 'border-[#C8102E]' : 'border-gray-200'
                  }`}
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
                {errors.country && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {errors.country}
                  </p>
                )}
              </div>
            </div>

            {/* Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-sm font-medium text-[#1F2933] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Min 8 characters"
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.password ? 'border-[#C8102E]' : 'border-gray-200'
                  }`}
                />
                {errors.password && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="reg-confirm-password"
                  className="block text-sm font-medium text-[#1F2933] mb-1.5"
                >
                  Confirm password
                </label>
                <input
                  id="reg-confirm-password"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    handleChange('confirmPassword', e.target.value)
                  }
                  placeholder="Re-enter password"
                  className={`w-full px-3.5 py-2.5 rounded-lg border text-sm bg-[#F7F5F0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1B3A5C]/30 ${
                    errors.confirmPassword
                      ? 'border-[#C8102E]'
                      : 'border-gray-200'
                  }`}
                />
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-[#C8102E]">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg bg-[#C8102E] hover:bg-[#a60d26] disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-5 text-sm text-center text-[#1F2933]/80">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-semibold text-[#1B3A5C] hover:text-[#C8102E] transition-colors"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
