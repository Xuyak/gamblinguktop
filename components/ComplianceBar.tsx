import { ShieldCheck } from "lucide-react"

export function ComplianceBar() {
  return (
    <div className="border-b border-[var(--color-card-border)] bg-[var(--color-card)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-[var(--color-copy)]">
          <span className="flex h-5 items-center rounded-full border border-[var(--color-accent)] px-1.5 font-bold text-[var(--color-accent)]">18+</span>
          <span>Please gamble responsibly. Gambling can be addictive.</span>
        </div>
        <div className="flex items-center gap-4 text-[var(--color-copy)]">
          <a
            href="https://www.gamblingcommission.gov.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 transition hover:text-[var(--color-ink)]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            UKGC Licensed
          </a>
          <a
            href="https://www.gamstop.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--color-ink)]"
          >
            GAMSTOP
          </a>
          <a
            href="https://www.gamcare.org.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--color-ink)]"
          >
            GamCare
          </a>
        </div>
      </div>
    </div>
  )
}
