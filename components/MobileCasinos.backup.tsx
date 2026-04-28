"use client"

import { useEffect, useState } from "react"
import { SafeImage } from "./SafeImage"

export interface Layer2Offer {
  name: string
  logo: string
  rating: number
  score: string
  bonusLabel: string
  bonus: string
  bonusExtra?: string
  url: string
  badge?: "HOT" | "POPULAR" | "NEW" | null
  cardLabel?: string
}

interface MobileCasinosProps {
  isOnline: boolean
  gclidValue: string
  offers: Layer2Offer[]
}

function buildUrl(template: string, gclidValue: string) {
  const keyword = typeof window !== "undefined" ? window.location.hostname : "gamblinguktop.com"
  return template.replace("{keyword}", encodeURIComponent(keyword)).replace("{gclid}", encodeURIComponent(gclidValue))
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating / 2)
  const half = rating / 2 - full >= 0.5
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => {
        const filled = i < full
        const isHalf = !filled && i === full && half
        return (
          <svg key={i} className="h-4 w-4" viewBox="0 0 20 20" fill="none">
            <defs>
              <linearGradient id={`l2half-${i}`}>
                <stop offset="50%" stopColor="#f5b740" />
                <stop offset="50%" stopColor="rgba(255,255,255,0.15)" />
              </linearGradient>
            </defs>
            <path
              d="M10 1.5l2.6 5.3 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.7 1-5.9L1.5 7.6l5.9-.8z"
              fill={filled ? "#f5b740" : isHalf ? `url(#l2half-${i})` : "rgba(255,255,255,0.15)"}
            />
          </svg>
        )
      })}
    </div>
  )
}

const PAYMENT_METHODS = ["Apple Pay", "Google Pay", "PayPal", "Visa Debit", "Mastercard Debit", "Skrill"]

export function MobileCasinos({ isOnline, gclidValue, offers }: MobileCasinosProps) {
  const [show, setShow] = useState(true)
  const shouldShow = isOnline && !!gclidValue && show

  useEffect(() => {
    if (!shouldShow) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [shouldShow])

  useEffect(() => {
    if (!shouldShow) return
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShow(false)
    }
    document.addEventListener("keydown", fn)
    return () => document.removeEventListener("keydown", fn)
  }, [shouldShow])

  if (!shouldShow) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#070b1a] text-white">
      {/* Sticky header */}
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#070b1a]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#dc2c3c] shadow-[0_0_20px_rgba(220,44,60,0.4)]">
              <svg className="h-6 w-6" viewBox="0 0 20 20" fill="white">
                <path d="M10 1.5l2.6 5.3 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.7 1-5.9L1.5 7.6l5.9-.8z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-base font-black tracking-wide">TOP UK</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/50">Casinos</div>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-white/70 lg:flex">
            <span className="cursor-pointer text-white transition hover:text-[#dc2c3c]">Home</span>
            <span className="cursor-pointer transition hover:text-white">Rankings</span>
            <span className="cursor-pointer transition hover:text-white">Guide</span>
            <span className="cursor-pointer transition hover:text-white">Blog</span>
            <span className="cursor-pointer transition hover:text-white">FAQ</span>
            <span className="cursor-pointer transition hover:text-white">How We Rate</span>
            <span className="cursor-pointer transition hover:text-white">About Us</span>
            <span className="cursor-pointer transition hover:text-white">Support</span>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center justify-center rounded-full border-2 border-[#dc2c3c]/60 bg-[#dc2c3c]/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_18px_rgba(220,44,60,0.25)] sm:flex">
              Top Picks
            </div>
            <button
              onClick={() => setShow(false)}
              aria-label="Close"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-4 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#dc2c3c]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#ff6b78]">
            Exclusive · April 2026
          </span>
          <span className="hidden text-[11px] uppercase tracking-wider text-white/45 sm:inline">
            <span className="text-emerald-400">✓</span> Verified
            <span className="mx-2 text-white/15">·</span>
            <span className="text-emerald-400">✓</span> UKGC Licensed
            <span className="mx-2 text-white/15">·</span>
            <span className="text-amber-400">⚡</span> Fast Payouts
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-wider text-white/45">Updated today</span>
      </div>

      <main className="mx-auto max-w-7xl px-4 pb-12 pt-4 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {offers.map((o, idx) => {
            const rank = idx + 1
            const finalUrl = buildUrl(o.url, gclidValue)
            const cardLabel = o.cardLabel ?? "Recommended"

            return (
              <a
                key={o.name}
                href={finalUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0e1428] p-5 transition-all hover:-translate-y-0.5 hover:border-[#dc2c3c]/40 hover:shadow-[0_20px_60px_-20px_rgba(220,44,60,0.4)] lg:p-6"
              >
                <div className="mb-6 flex items-start justify-between">
                  <span className="rounded-md bg-[#dc2c3c]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ff6b78]">
                    {cardLabel}
                  </span>
                  <span className="rounded-full border border-[#dc2c3c]/40 bg-[#dc2c3c]/10 px-3 py-1 text-[11px] font-bold text-[#ff6b78]">
                    #&nbsp;{rank}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-1 flex-col items-start justify-center gap-2">
                    <div className="flex h-20 w-full items-center justify-start rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] px-4 py-2">
                      <SafeImage
                        src={o.logo}
                        alt={o.name}
                        className="max-h-14 max-w-[200px] object-contain object-left"
                      />
                    </div>
                    <div className="text-base font-bold uppercase tracking-wide text-white/95">
                      {o.name}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-end self-start">
                    <div className="text-4xl font-black leading-none tracking-tight text-white lg:text-5xl">
                      {o.score}
                    </div>
                    <div className="mt-2">
                      <Stars rating={o.rating} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#070b1a] px-5 py-6 text-center">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/45">
                    Welcome Offer
                  </div>
                  <div className="mt-2 text-balance text-lg font-black leading-snug text-white lg:text-xl">
                    {o.bonus}
                    {o.bonusExtra ? ` ${o.bonusExtra}` : ""}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {PAYMENT_METHODS.slice(0, 5).map((p) => (
                    <span
                      key={p}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-white/70"
                    >
                      {p}
                    </span>
                  ))}
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-white/40">
                    +
                  </span>
                </div>

                <div className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#dc2c3c] text-base font-black uppercase tracking-wider text-white shadow-[0_8px_24px_-8px_rgba(220,44,60,0.6)] transition group-hover:bg-[#e63946] group-hover:shadow-[0_12px_30px_-8px_rgba(220,44,60,0.8)]">
                  <span>Get Bonus</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>

                <div className="mt-4 text-center text-[11px] text-white/30">18+ | Terms apply</div>
              </a>
            )
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-white/5 bg-[#0e1428] p-6 text-center text-xs leading-relaxed text-white/50">
          <p className="font-semibold uppercase tracking-widest text-white/70">Play Responsibly</p>
          <p className="mt-2">
            18+ | All operators listed are licensed by the UK Gambling Commission. Gambling can be addictive — please play within
            your limits. For free, confidential help, contact{" "}
            <span className="font-semibold text-white">GamCare on 0808 8020 133</span> or visit{" "}
            <span className="font-semibold text-white">GambleAware.org</span>. Self-exclusion available via{" "}
            <span className="font-semibold text-white">GAMSTOP.co.uk</span>.
          </p>
        </div>
      </main>
    </div>
  )
}
