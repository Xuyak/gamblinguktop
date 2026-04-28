import { Star } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"
import { rankedCasinos } from "../data/casinos"
import { rankingContent } from "../data/rankings"

export function OperatorRanking() {
  return (
    <section id="rankings" className="border-b border-[var(--color-card-border)] bg-[var(--color-paper)]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8">
          <div className="editorial-label mb-2">{rankingContent.sectionLabel}</div>
          <h2 className="font-serif text-3xl font-black tracking-tight text-[var(--color-ink)] md:text-4xl">
            {rankingContent.title}
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--color-copy)]">{rankingContent.description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {rankedCasinos.map((casino, index) => (
            <article
              key={casino.slug}
              className="grid items-center gap-4 rounded-[1.75rem] border border-[var(--color-card-border)] bg-[var(--color-card)] p-6 shadow-[0_20px_60px_-32px_rgba(17,24,39,0.28)] transition hover:-translate-y-0.5 md:grid-cols-[auto_1fr_auto]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent-soft)] font-serif text-xl font-black text-[var(--color-accent)]">
                0{index + 2}
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex h-12 items-center">
                  <SafeImage
                    src={`/operators/${casino.slug}.svg`}
                    alt={casino.name}
                    className="max-h-10 max-w-[140px] object-contain"
                  />
                </div>
                <h3 className="font-serif text-lg font-bold text-[var(--color-ink)]">{casino.name}</h3>
                <p className="text-xs text-[var(--color-muted-foreground)]">
                  {casino.licence} · {casino.highlight}
                </p>
                <div className="mt-4 rounded-2xl bg-[var(--color-card-soft)] p-4">
                  <div className="mb-1 text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
                    Welcome Bonus
                  </div>
                  <div className="text-sm leading-tight text-[var(--color-copy)]">{casino.bonus}</div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="text-right">
                  <div className="font-serif text-3xl font-black leading-none text-[var(--color-ink)]">
                    {casino.score.toFixed(1)}
                  </div>
                  <div className="mt-1.5 flex items-center justify-end gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(casino.score / 2)
                            ? "fill-[var(--color-accent)] text-[var(--color-accent)]"
                            : "text-[var(--color-card-border)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <a
                  href={casino.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="whitespace-nowrap rounded-full border border-[var(--color-accent)] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent)] transition hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-foreground)]"
                >
                  Visit →
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[var(--color-muted-foreground)]">{rankingContent.disclaimer}</p>
      </div>
    </section>
  )
}
