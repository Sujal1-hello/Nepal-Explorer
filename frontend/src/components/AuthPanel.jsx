import { Compass, Mountain, ShieldCheck } from 'lucide-react'

export default function AuthPanel({ title, subtitle }) {
  return (
    <div className="relative bg-[#1B3A5C] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-between overflow-hidden">
      {/* Top logo and copy */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2.5 mb-8">
          <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 text-[#E0A030]">
            <Mountain className="w-5 h-5" />
          </span>
          <span className="font-heading font-bold text-xl tracking-tight">
            Nepal Explorer
          </span>
        </div>

        <h2 className="text-3xl font-bold text-white leading-tight mb-4">
          {title}
        </h2>
        <p className="text-gray-200 leading-relaxed max-w-md">{subtitle}</p>

        <ul className="mt-8 space-y-4 text-sm text-gray-100">
          <li className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#E0A030]/20 text-[#E0A030] flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </span>
            <span>Plan treks, cities, and cultural festivals in one place.</span>
          </li>
          <li className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#E0A030]/20 text-[#E0A030] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <span>Separate roles for Tourists, Guides, and Administrators.</span>
          </li>
        </ul>
      </div>

      {/* Simple Himalayan mountain silhouette SVG (offline, zero network calls) */}
      <div className="relative z-10 mt-10 pt-6">
        <svg
          viewBox="0 0 420 140"
          className="w-full h-auto opacity-90"
          role="img"
          aria-label="Illustration of Himalayan peaks"
        >
          <circle cx="340" cy="36" r="20" fill="#E0A030" opacity="0.9" />
          <polygon points="0,140 90,48 180,140" fill="#274E78" />
          <polygon points="90,48 112,72 95,68 85,78 72,66" fill="#F7F5F0" opacity="0.9" />
          <polygon points="110,140 225,28 340,140" fill="#16304C" />
          <polygon points="225,28 258,61 236,56 222,69 205,54 192,61" fill="#FFFFFF" opacity="0.95" />
          <polygon points="255,140 345,62 420,140" fill="#274E78" />
          <polygon points="345,62 365,83 348,79 336,89 325,79" fill="#F7F5F0" opacity="0.85" />
        </svg>
        <p className="text-xs text-gray-300 mt-3">
          From the Himalayas to Lumbini — trusted travel guidance for Nepal.
        </p>
      </div>
    </div>
  )
}
