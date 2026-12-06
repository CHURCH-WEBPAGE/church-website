'use client'

import { useEffect, useState } from 'react'

/** Live days/hours/minutes/seconds until an event starts. */
export function EventCountdown({ start, end }: { start: string; end: string }) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (now === null) return <div className='h-[4.5rem]' aria-hidden />

  const from = Date.parse(start)
  if (now >= Date.parse(end))
    return (
      <p className='text-lg font-semibold text-white/80'>
        This event has ended.
      </p>
    )
  if (now >= from)
    return (
      <p className='text-gold flex items-center gap-2 text-lg font-semibold'>
        <span className='bg-gold size-2.5 animate-pulse rounded-full' />
        Happening now
      </p>
    )

  const s = Math.floor((from - now) / 1000)
  const parts = [
    { label: 'Days', value: Math.floor(s / 86400) },
    { label: 'Hours', value: Math.floor((s % 86400) / 3600) },
    { label: 'Minutes', value: Math.floor((s % 3600) / 60) },
    { label: 'Seconds', value: s % 60 }
  ]
  return (
    <div
      className='flex gap-3'
      role='timer'
      aria-label='Time until the event starts'
    >
      {parts.map(p => (
        <div
          key={p.label}
          className='min-w-[4.5rem] bg-white/10 px-3 py-2.5 text-center ring-1 ring-white/20'
        >
          <p className='font-display text-3xl font-bold tabular-nums'>
            {String(p.value).padStart(2, '0')}
          </p>
          <p className='text-[11px] tracking-wider text-white/70 uppercase'>
            {p.label}
          </p>
        </div>
      ))}
    </div>
  )
}
