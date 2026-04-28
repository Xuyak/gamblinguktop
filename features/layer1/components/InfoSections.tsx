import { BookOpen, Headphones, Scale, ShieldCheck, Users, Wallet } from "lucide-react"
import { methodologyCriteria, methodologyIntro, playerRights, warningSigns } from "../data/methodology"

const iconMap = {
  "shield-check": ShieldCheck,
  wallet: Wallet,
  headphones: Headphones,
  scale: Scale,
  "book-open": BookOpen,
  users: Users,
}

export function InfoSections() {
  return (
    <section id="guide" className="border-b border-[#2a2a2a] bg-[#0a0a0a]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-10 grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <div className="editorial-label mb-2">{methodologyIntro.sectionLabel}</div>
            <h2 className="font-serif text-3xl font-black leading-tight tracking-tight md:text-4xl">{methodologyIntro.title}</h2>
          </div>
          <p className="leading-relaxed text-white/70">{methodologyIntro.description}</p>
        </div>

        <div className="grid gap-px border border-[#2a2a2a] bg-[#2a2a2a] sm:grid-cols-2 lg:grid-cols-3">
          {methodologyCriteria.map((criterion) => {
            const Icon = iconMap[criterion.icon as keyof typeof iconMap]

            return (
              <div key={criterion.label} className="bg-[#141414] p-6">
                <Icon className="mb-4 h-6 w-6 text-[#dc2626]" />
                <h3 className="mb-2 font-serif text-lg font-bold text-white">{criterion.label}</h3>
                <p className="text-sm leading-relaxed text-white/65">{criterion.body}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="border border-[#2a2a2a] bg-[#141414] p-6">
            <div className="editorial-label mb-3">{playerRights.sectionLabel}</div>
            <h3 className="mb-4 font-serif text-2xl font-bold">{playerRights.title}</h3>
            <ul className="space-y-3 text-sm leading-relaxed text-white/75">
              {playerRights.items.map((item) => (
                <li key={item.label}>
                  <strong className="text-white">{item.label}</strong> — {item.body}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#2a2a2a] bg-[#141414] p-6">
            <div className="editorial-label mb-3">{warningSigns.sectionLabel}</div>
            <h3 className="mb-4 font-serif text-2xl font-bold">{warningSigns.title}</h3>
            <ul className="space-y-3 text-sm leading-relaxed text-white/75">
              {warningSigns.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href={warningSigns.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm font-bold text-[#dc2626] hover:underline"
            >
              {warningSigns.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
