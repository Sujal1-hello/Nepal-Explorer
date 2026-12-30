import { Link } from 'react-router-dom'
import { Mountain } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

// Simple site footer shown at the bottom of every page
export default function Footer() {
  return (
    <footer className="bg-[#1B3A5C] text-white mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 text-[#E0A030]">
              <Mountain className="w-4 h-4" />
            </span>
            <span className="font-heading font-semibold text-lg">
              Nepal Explorer
            </span>
          </div>

          <div className="flex items-center gap-6 text-sm text-gray-200">
            <Link to="/" className="hover:text-[#E0A030] transition-colors">
              Home
            </Link>
            <Link
              to="/destinations"
              className="hover:text-[#E0A030] transition-colors"
            >
              Destinations
            </Link>
            <Link to="/login" className="hover:text-[#E0A030] transition-colors">
              Login
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-300">
          <p>&copy; {CURRENT_YEAR} Nepal Explorer. Final Year Project — Sprint 1.</p>
          <p>Mock frontend build (no backend API connected yet).</p>
        </div>
      </div>
    </footer>
  )
}
