import { Check, Star, X } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"
import { featuredCasino } from "../data/featured-casino"

export function FeaturedCasino() {
  return (
    <section className="border-b border-[#2a2a2a] bg-[#0a0a0a]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="editorial-label mb-2">{featuredCasino.sectionLabel}</div>
            <h2 className="font-serif text-3xl font-black tracking-tight md:text-4xl">{featuredCasino.sectionTitle}</h2>
          </div>
          <span className="hidden rounded-sm bg-[#dc2626] px-3 py-1 text-xs font-bold uppercase tracking-widest text-white md:inline-block">
            {featuredCasino.badge}
          </span>
        </div>

        <article className="grid gap-0 border border-[#2a2a2a] bg-[#141414] md:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-between border-b border-[#2a2a2a] p-6 md:border-b-0 md:border-r md:p-8">
            <div>
              <div className="mb-5 flex h-24 items-center justify-center rounded border border-[#2a2a2a] bg-[#0a0a0a]">
                <SafeImage
                  src={featuredCasino.logo.src}
                  alt={featuredCasino.logo.alt}
                  className="max-h-16 max-w-[180px] object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="text-[0.65rem] font-bold uppercase tracking-widest text-white/40">Overall Score</div>
                <div className="font-serif text-5xl font-black text-white">
                  {featuredCasino.score}
                  <span className="text-2xl text-white/40">/10</span>
                </div>
                <div className="mt-2 flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#dc2626] text-[#dc2626]" />
                  ))}
                </div>
              </div>
            </div>

            <a
              href={featuredCasino.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-6 block w-full rounded-sm bg-[#dc2626] px-5 py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#b91c1c]"
            >
              Visit Casino →
            </a>
          </div>

          <div className="p-6 md:p-8">
            <div className="editorial-rule mb-5">
              <h3 className="font-serif text-2xl font-black leading-tight md:text-3xl">{featuredCasino.reviewTitle}</h3>
              <p className="mt-2 text-sm text-white/60">{featuredCasino.reviewMeta}</p>
            </div>

            <p className="leading-relaxed text-white/75">{featuredCasino.description}</p>

            <div className="mt-6 rounded-sm border border-[#dc2626]/30 bg-[#dc2626]/5 p-4">
              <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[#dc2626]">
                {featuredCasino.bonusLabel}
              </div>
              <div className="mt-1 font-serif text-2xl font-black text-white">{featuredCasino.bonus}</div>
              <div className="mt-1 text-xs text-white/50">{featuredCasino.bonusDisclaimer}</div>
            </div>

            <div className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <ul className="space-y-2">
                {featuredCasino.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2 text-sm text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a34a]" />
                    {pro}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {featuredCasino.cons.map((con) => (
                  <li key={con} className="flex items-start gap-2 text-sm text-white/60">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
