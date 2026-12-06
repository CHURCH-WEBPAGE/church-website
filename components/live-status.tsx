'use client'

import { useSyncExternalStore } from 'react'
import { featuredEvents } from '@/lib/content/events'
import { services, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export type Live = {
  /** A stream is on, or a service/event is under way. */
  on: boolean
  /** Confirmed live on YouTube right now. */
  confirmed: boolean
  /** Where "Join live stream" should go. */
  url: string
  /** What's on: the stream title, or the service/event name. */
  title?: string
}

const OFF: Live = { on: false, confirmed: false, url: site.liveStream }
const EARLY_MS = 10 * 60_000 // streams usually start a little early

/** The service or featured event happening now, by the church's timetable. */
function scheduledNow(now: number) {
  const lagos = new Date(now + 60 * 60_000) // WAT is UTC+1, no daylight saving
  const day = lagos.getUTCDay()
  const minutes = lagos.getUTCHours() * 60 + lagos.getUTCMinutes()
  const service = services.find(
    s =>
      s.day === day &&
      minutes >= s.start[0] * 60 + s.start[1] - EARLY_MS / 60_000 &&
      minutes < s.end[0] * 60 + s.end[1]
  )
  if (service) return service.name
  return featuredEvents.find(
    e => now >= Date.parse(e.start) - EARLY_MS && now < Date.parse(e.end)
  )?.title
}

let state: Live = OFF
let timer: ReturnType<typeof setInterval> | undefined
const listeners = new Set<() => void>()

async function refresh() {
  if (document.visibilityState === 'hidden') return
  const scheduled = scheduledNow(Date.now())
  let next: Live = scheduled
    ? { on: true, confirmed: false, url: site.liveStream, title: scheduled }
    : OFF
  try {
    const res = await fetch('/api/live')
    const data: { live: boolean; url?: string; title?: string } =
      await res.json()
    if (data.live && data.url)
      next = { on: true, confirmed: true, url: data.url, title: data.title }
  } catch {
    // Keep the timetable-based answer.
  }
  if (
    next.on !== state.on ||
    next.url !== state.url ||
    next.title !== state.title
  ) {
    state = next
    listeners.forEach(l => l())
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) {
    refresh()
    timer = setInterval(refresh, 60_000)
    document.addEventListener('visibilitychange', refresh)
  }
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }
}

/** Whether the church is live now, checked every minute. */
export function useLive(): Live {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => OFF
  )
}

/** A pulsing red "on air" dot. */
export function LiveDot({ className = 'bg-white' }: { className?: string }) {
  return (
    <span className='relative flex size-2.5'>
      <span
        className={cn(
          'absolute inline-flex size-full animate-ping rounded-full opacity-75',
          className
        )}
      />
      <span
        className={cn('relative inline-flex size-2.5 rounded-full', className)}
      />
    </span>
  )
}
