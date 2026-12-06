'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * Start every new page at the top. Next.js skips sticky elements when it
 * decides where to scroll, and every page here opens with a sticky hero, so
 * without this you could land mid-page (or at the footer) after clicking a
 * link. Back/forward keeps the browser's own scroll restoration.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  const first = useRef(true)
  const fromHistory = useRef(false)

  useEffect(() => {
    const onPop = () => (fromHistory.current = true)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (fromHistory.current) {
      fromHistory.current = false
      return
    }
    const target = window.location.hash
      ? document.getElementById(
          decodeURIComponent(window.location.hash.slice(1))
        )
      : null
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
