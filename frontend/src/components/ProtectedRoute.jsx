import { Link, Navigate, useLocation } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { useAuth } from '../context/useAuth'

// Role-based access guard (WBS 1.2.5).
// allowedRoles is an array like ['admin'] or ['tourist', 'guide'].
export default function ProtectedRoute({ allowedRoles = [], children }) {
  const { user, isAuthenticated } = useAuth()
  const location = useLocation()

  // Step 1: If the visitor is not logged in, send them to /login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Step 2: If logged in but role is not allowed, show Access denied
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <section className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-8 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#C8102E]/10 flex items-center justify-center mb-4">
            <ShieldAlert className="w-7 h-7 text-[#C8102E]" />
          </div>
          <h1 className="text-2xl font-bold text-[#1B3A5C] mb-2">
            Access denied
          </h1>
          <p className="text-[#1F2933]/80 mb-6">
            You are logged in as <strong className="uppercase">{user.role}</strong>.
            This page is restricted to authorized roles only.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#C8102E] text-white font-semibold hover:bg-[#a60d26] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </section>
    )
  }

  // Step 3: User is allowed — render the protected page
  return children
}
