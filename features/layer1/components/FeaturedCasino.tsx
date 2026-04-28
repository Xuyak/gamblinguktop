import { Check, Star, X } from "lucide-react"
import { SafeImage } from "@/components/SafeImage"
import { featuredCasino } from "../data/casinos"

export function FeaturedCasino() {
  return (
    <section className="border-b border-[var(--color-card-border)] bg-[var(--color-paper)]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="editorial-label mb-2">Lead Pick</div>
            <h2 className="font-serif text-3xl font-black tracking-tight text-[var(--color-ink)] md:text-4xl">
              Our first click this week
            </h2>
          </div>
          <span className="hidden rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-accent-foreground)] md:inline-block">
            Quickest all-rounder
          </span>
        </div>

        <article className="grid gap-0 overflow-hidden rounded-[2rem] border border-[var(--color-card-border)] bg-[var(--color-card)] shadow-[0_24px_80px_-32px_rgba(17,24,39,0.35)] md:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-between border-b border-[var(--color-card-border)] p-6 md:border-b-0 md:border-r md:p-8">
            <div>
              <div className="mb-5 flex h-24 items-center justify-center rounded-[1.25rem] border border-[var(--color-card-border)] bg-[var(--color-card-soft)]">
                <SafeImage
                  src={`/operators/${featuredCasino.slug}.svg`}
                  alt={featuredCasino.name}
                  className="max-h-16 max-w-[180px] object-contain"
                />
              </div>
              <div className="space-y-1">
                <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-muted-foreground)]">
                  Overall Score
                </div>
                <div className="font-serif text-5xl font-black text-[var(--color-ink)]">
                  {featuredCasino.score.toFixed(1)}
                  <span className="text-2xl text-[var(--color-muted-foreground)]">/10</span>
                </div>
                <div className="mt-2 flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[var(--color-accent)] text-[var(--color-accent)]" />
                  ))}
                </div>
              </div>
            </div>

            <a
              href={featuredCasino.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-6 block w-full rounded-full bg-[var(--color-accent)] px-5 py-3.5 text-center text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent-foreground)] transition hover:opacity-90"
            >
              Open Site →
            </a>
          </div>

          <div className="p-6 md:p-8">
            <div className="editorial-rule mb-5">
              <h3 className="font-serif text-2xl font-black leading-tight text-[var(--color-ink)] md:text-3xl">
                {featuredCasino.reviewTitle}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">{featuredCasino.reviewMeta}</p>
            </div>

            <p className="leading-relaxed text-[var(--color-copy)]">{featuredCasino.description}</p>

            <div className="mt-6 rounded-[1.25rem] border border-[var(--color-card-border)] bg-[var(--color-card-soft)] p-5">
              <div className="text-[0.65rem] font-bold uppercase tracking-widest text-[var(--color-accent)]">
                Welcome Offer
              </div>
              <div className="mt-1 font-serif text-2xl font-black text-[var(--color-ink)]">{featuredCasino.bonus}</div>
              <div className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                18+ | Terms apply | Read full operator conditions
              </div>
            </div>

            <div className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              <ul className="space-y-2">
                {featuredCasino.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2 text-sm text-[var(--color-copy)]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                    {pro}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {featuredCasino.cons.map((con) => (
                  <li key={con} className="flex items-start gap-2 text-sm text-[var(--color-muted-foreground)]">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-muted-foreground)]" />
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
