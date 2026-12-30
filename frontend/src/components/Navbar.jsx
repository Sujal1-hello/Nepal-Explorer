import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, Mountain, ShieldCheck, User, X } from 'lucide-react'
import { useAuth } from '../context/useAuth'

// Sticky navigation bar shown at the top of every page
export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Handle logout and return to the home page
  function handleLogout() {
    logout()
    setMobileOpen(false)
    navigate('/')
  }

  // Shared style helper for Home and Destinations links
  function navLinkClass({ isActive }) {
    return isActive
      ? 'text-[#C8102E] font-semibold transition-colors'
      : 'text-[#1F2933] hover:text-[#1B3A5C] font-medium transition-colors'
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[#1B3A5C] font-heading font-bold text-xl tracking-tight"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#1B3A5C] text-[#E0A030]">
              <Mountain className="w-5 h-5" />
            </span>
            <span>Nepal Explorer</span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/destinations" className={navLinkClass}>
              Destinations
            </NavLink>
            {isAuthenticated && user.role === 'admin' && (
              <NavLink to="/admin" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#E0A030]" />
                  Admin
                </span>
              </NavLink>
            )}
          </nav>

          {/* Desktop auth area */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 text-sm text-[#1F2933] bg-[#F7F5F0] px-3 py-1.5 rounded-lg border border-gray-200">
                  <User className="w-4 h-4 text-[#1B3A5C]" />
                  <span className="font-medium">{user.name}</span>
                  <span className="text-xs uppercase tracking-wide px-2 py-0.5 rounded bg-[#1B3A5C] text-white">
                    {user.role}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-5 py-2 rounded-lg text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-[#1B3A5C] hover:bg-[#F7F5F0] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-gray-100 flex flex-col gap-3">
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/destinations"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Destinations
            </NavLink>
            {isAuthenticated && user.role === 'admin' && (
              <NavLink
                to="/admin"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Admin
              </NavLink>
            )}

            <div className="pt-2 border-t border-gray-100 flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 text-sm text-[#1F2933]">
                    <User className="w-4 h-4 text-[#1B3A5C]" />
                    <span className="font-medium">{user.name}</span>
                    <span className="text-xs uppercase px-2 py-0.5 rounded bg-[#1B3A5C] text-white">
                      {user.role}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-lg text-sm font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26]"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
