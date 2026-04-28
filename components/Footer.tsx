import Link from "next/link"
import { Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-card-border)] bg-[var(--color-paper)]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-10 grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] font-serif text-sm font-black text-[var(--color-accent-foreground)]">
                G
              </span>
              <span className="font-serif text-xl font-black tracking-tight text-[var(--color-ink)]">{siteConfig.name}</span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--color-copy)]">
              A tighter UK casino shortlist built around usability, terms and withdrawal sanity checks.
            </p>
          </div>

          <div>
            <div className="mb-4 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Sections
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-copy)]">
              <li><Link href="/" className="hover:text-[var(--color-ink)]">Reviews</Link></li>
              <li><Link href="#rankings" className="hover:text-[var(--color-ink)]">Rankings</Link></li>
              <li><Link href="#guide" className="hover:text-[var(--color-ink)]">Checks</Link></li>
              <li><Link href="/responsible-gambling" className="hover:text-[var(--color-ink)]">Responsible Gambling</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-4 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Legal
            </div>
            <ul className="space-y-2 text-sm text-[var(--color-copy)]">
              <li><Link href="/privacy" className="hover:text-[var(--color-ink)]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--color-ink)]">Terms of Use</Link></li>
              <li>
                <a href="https://www.gamblingcommission.gov.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-ink)]">UKGC</a>
              </li>
              <li>
                <a href="https://www.gamstop.co.uk/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-ink)]">GAMSTOP</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="mb-4 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
              Help & Support
            </div>
            <a
              href="tel:08088020133"
              className="mb-3 flex items-center gap-2 rounded-full border border-[var(--color-card-border)] bg-[var(--color-card)] px-3 py-2.5 text-sm font-semibold text-[var(--color-accent)] transition hover:bg-[var(--color-card-soft)]"
            >
              <Phone className="h-4 w-4" />
              GamCare: 0808 8020 133
            </a>
            <p className="text-xs leading-relaxed text-[var(--color-copy)]">
              Free, confidential support 24/7 for anyone affected by gambling-related harm.
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--color-card-border)] pt-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
            <span className="flex h-7 w-fit items-center rounded-full border border-[var(--color-accent)] px-2 text-xs font-black text-[var(--color-accent)]">
              18+
            </span>
            <p className="text-sm leading-relaxed text-[var(--color-copy)]">
              <strong className="text-[var(--color-ink)]">18+ | Please gamble responsibly. Gambling can be addictive.</strong>{" "}
              For help visit GambleAware.org or call GamCare: 0808 8020 133 (free). Self-exclusion: GAMSTOP.co.uk
            </p>
          </div>
          <div className="flex flex-col gap-3 text-xs text-[var(--color-muted-foreground)] md:flex-row md:items-center md:justify-between">
            <p>© 2026 {siteConfig.name}. All operators listed hold a UK Gambling Commission licence.</p>
            <p>This site contains affiliate links — earnings do not influence editorial.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
