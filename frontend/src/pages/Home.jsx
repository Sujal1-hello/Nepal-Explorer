import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Compass, Hotel, ShieldCheck } from 'lucide-react'
import heroImage from '../assets/nepal-hero.jpg'
import { useAuth } from '../context/useAuth'

// Simple Home page with hero section and three clean overview cards
export default function Home() {
  const { user, isAuthenticated } = useAuth()

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#1B3A5C] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#E0A030]/20 text-[#E0A030] mb-5">
                Welcome to Nepal Explorer
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
                Discover Nepal with confidence
              </h1>
              <p className="text-gray-200 text-lg leading-relaxed mb-8 max-w-xl">
                Plan your journey across the Himalayas, heritage valleys, and
                cultural festivals with trusted guidance built for tourists and
                local guides.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                {!isAuthenticated ? (
                  <>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors shadow-sm"
                    >
                      Login
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/register"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
                    >
                      Create account
                    </Link>
                  </>
                ) : user.role === 'admin' ? (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors shadow-sm"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Go to Admin dashboard
                  </Link>
                ) : (
                  <Link
                    to="/destinations"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-[#C8102E] hover:bg-[#a60d26] transition-colors shadow-sm"
                  >
                    Explore Destinations
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>

            {/* Real Himalayan sunrise photograph */}
            <div className="hidden lg:block">
              <div className="relative rounded-xl overflow-hidden border border-white/15 shadow-xl">
                <img
                  src={heroImage}
                  alt="Sunrise over snow-capped Annapurna peaks in Nepal"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A5C]/80 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 right-4 text-xs font-medium text-gray-100">
                  Annapurna Range at Sunrise, Nepal
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple three-card highlight section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1B3A5C] mb-3">
            Everything you need for your trip
          </h2>
          <p className="text-[#1F2933]/80">
            Explore destinations, vetted hotels, cultural festivals, and guided
            travel packages across Nepal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-11 h-11 rounded-lg bg-[#1B3A5C]/10 text-[#1B3A5C] flex items-center justify-center mb-4">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1B3A5C] mb-2">
              Destinations
            </h3>
            <p className="text-sm text-[#1F2933]/80 leading-relaxed">
              Curated guides for trekking regions, heritage towns, and wildlife
              parks across Nepal.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-11 h-11 rounded-lg bg-[#E0A030]/15 text-[#b37c1b] flex items-center justify-center mb-4">
              <Hotel className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1B3A5C] mb-2">
              Hotels &amp; Stays
            </h3>
            <p className="text-sm text-[#1F2933]/80 leading-relaxed">
              Comfortable stays and mountain lodges vetted for safety and guest
              experience.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="w-11 h-11 rounded-lg bg-[#C8102E]/10 text-[#C8102E] flex items-center justify-center mb-4">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1B3A5C] mb-2">
              Festivals &amp; Packages
            </h3>
            <p className="text-sm text-[#1F2933]/80 leading-relaxed">
              Explore cultural calendars like Dashain and Tihar alongside guided
              travel packages.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
