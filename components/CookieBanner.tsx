"use client"

import { useEffect, useState } from "react"

export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const accepted = localStorage.getItem("cookies_accepted")
    if (!accepted) setShow(true)
  }, [])

  const accept = () => {
    localStorage.setItem("cookies_accepted", "1")
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-[#2a2a2a] bg-[#0a0a0a]/98 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
        <p className="text-sm text-white/75 flex-1 leading-relaxed">
          We use essential cookies to operate this site and analytics cookies to understand how readers
          use it. By continuing you accept our{" "}
          <a href="/privacy" className="underline text-[#fca5a5]">privacy policy</a>.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={accept}
            className="rounded-sm bg-[#dc2626] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#b91c1c] transition"
          >
            Accept
          </button>
          <a
            href="/privacy"
            className="rounded-sm border border-[#2a2a2a] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white/70 hover:text-white hover:border-white/40 transition"
          >
            Settings
          </a>
        </div>
      </div>
    </div>
  )
}
