"use client"

import { useEffect, useState } from "react"

export function AgeVerificationPopup() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const verified = localStorage.getItem("age_verified")
    if (!verified) setShow(true)
  }, [])

  useEffect(() => {
    if (!show) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [show])

  const yes = () => {
    localStorage.setItem("age_verified", "1")
    setShow(false)
  }

  const no = () => {
    window.location.href = "https://www.google.com"
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4">
      <div className="w-full max-w-md border border-[#2a2a2a] bg-[#0a0a0a] p-8 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#dc2626] font-serif text-2xl font-black text-[#dc2626]">
          18+
        </div>
        <div className="editorial-label mb-2">Age Verification</div>
        <h2 className="font-serif text-2xl font-black mb-3">Are you 18 or older?</h2>
        <p className="text-sm text-white/65 mb-6 leading-relaxed">
          This site contains information about gambling intended for adults aged 18 and over in the United
          Kingdom. By clicking &ldquo;Yes&rdquo; you confirm you are of legal gambling age.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={yes}
            className="rounded-sm bg-[#dc2626] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#b91c1c] transition"
          >
            Yes, I&apos;m 18+
          </button>
          <button
            onClick={no}
            className="rounded-sm border border-[#2a2a2a] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white/70 hover:text-white hover:border-white/40 transition"
          >
            No
          </button>
        </div>
        <p className="mt-5 text-xs text-white/40 leading-relaxed">
          Need help? Contact GamCare on{" "}
          <a href="tel:08088020133" className="text-[#fca5a5] hover:underline">
            0808 8020 133
          </a>
        </p>
      </div>
    </div>
  )
}
