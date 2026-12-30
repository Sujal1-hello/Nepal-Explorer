import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

// Simple placeholder page so the Navbar "Destinations" link works cleanly
export default function Destinations() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 sm:p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-[#1B3A5C]/10 text-[#1B3A5C] flex items-center justify-center mb-4">
          <MapPin className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-bold text-[#1B3A5C] mb-3">Destinations</h1>
        <p className="text-[#1F2933]/80 max-w-md mx-auto mb-6">
          Destination listings, maps, and travel guides are planned for the next
          sprint of Nepal Explorer.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
