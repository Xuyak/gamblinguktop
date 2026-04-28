import { heroContent } from "../data/hero"

export function HeroSection() {
  return (
    <section className="relative border-b border-[#2a2a2a]">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="mb-6 flex items-center gap-3">
          <span className="pulse-dot h-2 w-2 rounded-full bg-[#dc2626]" />
          <span className="editorial-label">{heroContent.editionLabel}</span>
        </div>

        <h1 className="font-serif text-4xl font-black leading-[1.05] tracking-tight text-balance md:text-6xl lg:text-7xl">
          {heroContent.title.leading} <span className="italic text-[#dc2626]">{heroContent.title.accent}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/70">{heroContent.description}</p>

        <div className="mt-10 grid grid-cols-2 gap-px border border-[#2a2a2a] bg-[#2a2a2a] md:grid-cols-4">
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
    <div className="bg-[#0a0a0a] px-5 py-5">
      <div className="font-serif text-3xl font-black text-white md:text-4xl">{value}</div>
      <div className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/50">{label}</div>
    </div>
  )
}
