import { Star } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"
import { rankedCasinos, rankingContent } from "../data/rankings"

export function OperatorRanking() {
  return (
    <section id="rankings" className="border-b border-[#2a2a2a]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8">
          <div className="editorial-label mb-2">{rankingContent.sectionLabel}</div>
          <h2 className="font-serif text-3xl font-black tracking-tight md:text-4xl">{rankingContent.title}</h2>
          <p className="mt-3 max-w-2xl text-white/60">{rankingContent.description}</p>
        </div>

        <div className="divide-y divide-[#2a2a2a] border border-[#2a2a2a] bg-[#141414]">
          {rankedCasinos.map((casino) => (
            <article
              key={casino.slug}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-5 transition hover:bg-[#1a1a1a] md:grid-cols-[auto_1fr_auto_auto_auto] md:gap-6 md:p-6"
            >
              <div className="w-10 text-center font-serif text-3xl font-black text-[#dc2626] md:text-4xl">
                {casino.rank.toString().padStart(2, "0")}
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex h-12 items-center">
                  <SafeImage
                    src={`/operators/${casino.slug}.svg`}
                    alt={casino.name}
                    className="max-h-10 max-w-[140px] object-contain"
                  />
                </div>
                <h3 className="font-serif text-lg font-bold text-white">{casino.name}</h3>
                <p className="text-xs text-white/50">
                  {casino.licence} · {casino.highlight}
                </p>
              </div>

              <div className="hidden min-w-[180px] md:block">
                <div className="mb-1 text-[0.65rem] font-bold uppercase tracking-widest text-white/40">Welcome Bonus</div>
                <div className="text-sm leading-tight text-white/85">{casino.bonus}</div>
              </div>

              <div className="hidden min-w-[64px] flex-col items-center md:flex">
                <div className="font-serif text-2xl font-black leading-none text-white">{casino.score}</div>
                <div className="mt-1.5 flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(casino.score / 2) ? "fill-[#dc2626] text-[#dc2626]" : "text-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <a
                href={casino.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="whitespace-nowrap rounded-sm border border-[#dc2626] bg-transparent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#dc2626] transition hover:bg-[#dc2626] hover:text-white"
              >
                Visit →
              </a>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-white/40">{rankingContent.disclaimer}</p>
      </div>
    </section>
  )
}
