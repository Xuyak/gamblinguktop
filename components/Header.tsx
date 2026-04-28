import Link from "next/link"
import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#2a2a2a] bg-[#0a0a0a]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0a0a0a]/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-[#dc2626] font-serif text-sm font-black text-white">
            G
          </span>
          <span className="font-serif text-xl font-black tracking-tight text-white">{siteConfig.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/70">
          <Link href="/" className="hover:text-white transition">
            Reviews
          </Link>
          <Link href="#rankings" className="hover:text-white transition">
            Rankings
          </Link>
          <Link href="#guide" className="hover:text-white transition">
            Guide
          </Link>
          <Link href="/responsible-gambling" className="hover:text-white transition">
            Responsible Gambling
          </Link>
        </nav>

        <a
          href="tel:08088020133"
          className="flex items-center gap-2 rounded-full border border-[#dc2626]/40 bg-[#dc2626]/10 px-3 py-1.5 text-xs font-semibold text-[#fca5a5] hover:bg-[#dc2626]/20 transition"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">GamCare</span>
          <span>0808 8020 133</span>
        </a>
      </div>
    </header>
  )
}
