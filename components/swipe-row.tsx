'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * A row of cards that visitors swipe through, snapping card by card, with a
 * progress bar and arrow buttons underneath.
 */
export function SwipeRow({
  children,
  className,
  light = false
}: {
  children: ReactNode
  className?: string
  light?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const onScroll = () => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
  }

  const step = (dir: 1 | -1) => {
    const el = ref.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  const arrow = cn(
    'flex size-11 items-center justify-center border transition disabled:opacity-30',
    light
      ? 'border-white/60 text-white hover:bg-white hover:text-stone-900'
      : 'border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white'
  )

  return (
    <div className={className}>
      <div
        ref={ref}
        onScroll={onScroll}
        className='-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 pb-2 [&::-webkit-scrollbar]:hidden'
      >
        {children}
      </div>
      <div className='mt-6 flex items-center gap-5'>
        <div
          className={cn(
            'relative h-0.5 flex-1 overflow-hidden',
            light ? 'bg-white/20' : 'bg-stone-200'
          )}
        >
          <span
            className='bg-gold absolute inset-y-0 left-0 transition-[width] duration-150'
            style={{ width: `${Math.max(12, progress * 100)}%` }}
          />
        </div>
        <div className='flex gap-2'>
          <button
            type='button'
            aria-label='Previous'
            onClick={() => step(-1)}
            disabled={progress <= 0.001}
            className={arrow}
          >
            <ArrowLeft className='size-4' />
          </button>
          <button
            type='button'
            aria-label='Next'
            onClick={() => step(1)}
            disabled={progress >= 0.999}
            className={arrow}
          >
            <ArrowRight className='size-4' />
          </button>
        </div>
      </div>
    </div>
  )
}
