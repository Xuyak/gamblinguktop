import Link from "next/link"
import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded bg-[#dc2626] font-serif text-sm font-black text-white">
                G
              </span>
              <span className="font-serif text-xl font-black tracking-tight text-white">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              Independent UK casino reviews. No paid placements. Editorial integrity since 2023.
            </p>
          </div>

          <div>
            <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40 mb-4">
              Sections
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white">Reviews</Link></li>
              <li><Link href="#rankings" className="hover:text-white">Rankings</Link></li>
              <li><Link href="#guide" className="hover:text-white">Methodology</Link></li>
              <li><Link href="/responsible-gambling" className="hover:text-white">Responsible Gambling</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40 mb-4">
              Legal
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Use</Link></li>
              <li>
                <a href="https://www.gamblingcommission.gov.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-white">UKGC</a>
              </li>
              <li>
                <a href="https://www.gamstop.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-white">GAMSTOP</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40 mb-4">
              Help & Support
            </div>
            <a
              href="tel:08088020133"
              className="flex items-center gap-2 rounded-sm border border-[#dc2626]/40 bg-[#dc2626]/10 px-3 py-2.5 text-sm font-semibold text-[#fca5a5] hover:bg-[#dc2626]/20 transition mb-3"
            >
              <Phone className="h-4 w-4" />
              GamCare: 0808 8020 133
            </a>
            <p className="text-xs text-white/50 leading-relaxed">
              Free, confidential support 24/7 for anyone affected by gambling-related harm.
            </p>
          </div>
        </div>

        <div className="border-t border-[#2a2a2a] pt-8">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
            <span className="flex h-7 items-center rounded border border-[#dc2626] px-2 text-xs font-black text-[#dc2626] w-fit">
              18+
            </span>
            <p className="text-sm text-white/70 leading-relaxed">
              <strong className="text-white">18+ | Please gamble responsibly. Gambling can be addictive.</strong>{" "}
              For help visit GambleAware.org or call GamCare: 0808 8020 133 (free). Self-exclusion: GAMSTOP.co.uk
            </p>
          </div>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-white/40">
            <p>© 2026 {siteConfig.name}. All operators listed hold a UK Gambling Commission licence.</p>
            <p>This site contains affiliate links — earnings do not influence editorial.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
