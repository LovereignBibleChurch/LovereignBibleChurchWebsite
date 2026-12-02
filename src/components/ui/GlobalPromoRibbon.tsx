"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function GlobalPromoRibbon() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const dismissed = typeof window !== "undefined" && localStorage.getItem("promoRibbonDismissed") === "true"
    if (dismissed) setVisible(false)
  }, [])

  const dismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem("promoRibbonDismissed", "true")
    } catch {}
  }

  if (!visible) return null

  return (
    <div className="fixed left-0 w-full z-60 top-16 md:top-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between rounded-md border border-[#d8b267]/30 bg-[#1c1b17] backdrop-blur-sm px-4 py-2 text-sm text-[#f5f0e6] shadow-lg">
          <Link href="/books" className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#d8b267]" />
            <span className="font-medium">New and Featured: Explore Our Books</span>
            <span className="hidden sm:inline text-white/65">Tap to browse titles</span>
          </Link>
          <button
            onClick={dismiss}
            aria-label="Dismiss promo ribbon"
            className="rounded px-2 py-1 text-white/65 hover:text-white hover:bg-white/10 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

