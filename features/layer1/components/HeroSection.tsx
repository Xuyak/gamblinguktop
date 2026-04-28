import { heroContent } from "../data/hero"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--color-card-border)] bg-[var(--color-paper)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(15,118,110,0.16),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(217,119,6,0.14),transparent_28%),linear-gradient(180deg,rgba(255,252,245,0.9),rgba(248,244,232,0.96))]" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="mb-6 flex items-center gap-3">
          <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--color-accent)]" />
          <span className="editorial-label">{heroContent.editionLabel}</span>
        </div>

        <h1 className="max-w-4xl font-serif text-4xl font-black leading-[1.02] tracking-tight text-balance text-[var(--color-ink)] md:text-6xl lg:text-7xl">
          {heroContent.title.leading} <span className="italic text-[var(--color-accent)]">{heroContent.title.accent}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-[var(--color-copy)]">{heroContent.description}</p>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {heroContent.stats.map((stat) => (
            <Stat key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--color-card-border)] bg-[rgba(255,255,255,0.55)] px-5 py-5 backdrop-blur-sm">
      <div className="font-serif text-3xl font-black text-[var(--color-ink)] md:text-4xl">{value}</div>
      <div className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
        {label}
      </div>
    </div>
  )
}
