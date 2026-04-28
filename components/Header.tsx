import Link from "next/link"
import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-card-border)] bg-[rgba(246,241,231,0.88)] backdrop-blur supports-[backdrop-filter]:bg-[rgba(246,241,231,0.72)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] font-serif text-sm font-black text-[var(--color-accent-foreground)]">
            G
          </span>
          <span className="font-serif text-xl font-black tracking-tight text-[var(--color-ink)]">{siteConfig.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-copy)]">
          <Link href="/" className="transition hover:text-[var(--color-ink)]">
            Reviews
          </Link>
          <Link href="#rankings" className="transition hover:text-[var(--color-ink)]">
            Rankings
          </Link>
          <Link href="#guide" className="transition hover:text-[var(--color-ink)]">
            Guide
          </Link>
          <Link href="/responsible-gambling" className="transition hover:text-[var(--color-ink)]">
            Responsible Gambling
          </Link>
        </nav>

        <a
          href="tel:08088020133"
          className="flex items-center gap-2 rounded-full border border-[var(--color-card-border)] bg-[var(--color-card)] px-3 py-1.5 text-xs font-semibold text-[var(--color-accent)] transition hover:bg-[var(--color-card-soft)]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">GamCare</span>
          <span>0808 8020 133</span>
        </a>
      </div>
    </header>
  )
}
