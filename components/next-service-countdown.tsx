'use client'

import { useEffect, useState } from 'react'
import { LiveDot, useLive } from '@/components/live-status'
import { nextOccurrence } from '@/lib/schedule'
import { services } from '@/lib/site'

const dayNames = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
]

function nextService(now: number) {
  return services
    .map(s => ({
      day: dayNames[s.day],
      time: s.schedule.split(' | ')[1],
      at: nextOccurrence(s.day, s.start[0], s.start[1], now)
    }))
    .sort((a, b) => a.at - b.at)[0]
}

function timeLeft(ms: number) {
  const m = Math.max(1, Math.round(ms / 60_000))
  const d = Math.floor(m / 1440)
  const h = Math.floor((m % 1440) / 60)
  if (d > 0) return `in ${d}d ${h}h`
  if (h > 0) return `in ${h}h ${m % 60}m`
  return `in ${m}m`
}

/**
 * One line for the header's top bar: the next service and how long until it
 * starts, or a "Live now" link while the church is streaming.
 */
export function NextServiceTicker() {
  // Render nothing on the server: the time left depends on the visitor's clock.
  const [now, setNow] = useState<number | null>(null)
  const live = useLive()

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  if (live.on)
    return (
      <a
        href={live.url}
        target='_blank'
        rel='noreferrer'
        className='flex items-center gap-2.5 text-red-400 hover:text-white'
      >
        <LiveDot className='bg-red-500' />
        Live now{live.title ? `: ${live.title}` : ''} · Join live stream
      </a>
    )

  if (now === null) return <span aria-hidden />

  const next = nextService(now)
  return (
    <span>
      Next service:{' '}
      <span className='text-white'>
        {next.day} {next.time}
      </span>{' '}
      · {timeLeft(next.at - now)}
    </span>
  )
}
