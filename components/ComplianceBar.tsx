import { ShieldCheck } from "lucide-react"

export function ComplianceBar() {
  return (
    <div className="border-b border-[#2a2a2a] bg-[#141414]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-white/60">
          <span className="flex h-5 items-center rounded border border-white/20 px-1.5 font-bold">18+</span>
          <span>Please gamble responsibly. Gambling can be addictive.</span>
        </div>
        <div className="flex items-center gap-4 text-white/60">
          <a
            href="https://www.gamblingcommission.gov.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-white transition"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#dc2626]" />
            UKGC Licensed
          </a>
          <a
            href="https://www.gamstop.co.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            GAMSTOP
          </a>
          <a
            href="https://www.gamcare.org.uk/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            GamCare
          </a>
        </div>
      </div>
    </div>
  )
}
