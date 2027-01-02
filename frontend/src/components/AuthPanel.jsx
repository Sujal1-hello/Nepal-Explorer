import { BadgeCheck } from 'lucide-react'
import authBgImage from '../assets/nepal-auth.jpg'

// Left photo card for the split Login and Register pages (matches Stitch UI).
export default function AuthPanel({
  badge = 'Verified guides. Trusted information.',
  quote = '“In the stillness of the Himalayas, every journey begins with careful preparation and local wisdom.”',
  subtitle = 'Save your pre-travel checklists, compare vetted mountain lodges, and connect directly with document-checked Nepali guides.',
}) {
  return (
    <div className="relative min-h-[340px] lg:min-h-[540px] rounded-xl overflow-hidden flex flex-col justify-end p-8 sm:p-10 text-white shadow-sm">
      {/* Real Nepal mountain & Phewa Lake sunrise background photo */}
      <img
        src={authBgImage}
        alt="Sunrise over Pokhara Peace Pagoda and Annapurna range in Nepal"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark gradient overlay so white text stays crisp and easy to read */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#132942]/95 via-[#1B3A5C]/65 to-[#1B3A5C]/25" />

      {/* Bottom text content matching the Stitch design */}
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1B3A5C]/85 border border-white/15 text-xs font-medium text-white mb-4">
          <BadgeCheck className="w-4 h-4 text-[#E0A030] shrink-0" />
          <span>{badge}</span>
        </div>

        <h2 className="text-2xl sm:text-[26px] font-bold text-white leading-snug mb-3">
          {quote}
        </h2>
        <p className="text-sm text-gray-200 leading-relaxed max-w-md">
          {subtitle}
        </p>
      </div>
    </div>
  )
}
