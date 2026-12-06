'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll
} from 'motion/react'
import { ArrowRight, CalendarDays, Radio, X } from 'lucide-react'
import { LiveDot, useLive } from '@/components/live-status'
import { ease } from '@/components/motion'
import { cn } from '@/lib/utils'

export type BannerEvent = {
  slug: string
  title: string
  when: string
  end: string
  picture?: string
  /** Flyers are portrait; calendar images are landscape. */
  portrait: boolean
}

const EVENTS_KEY = 'events-banner-closed'
const LIVE_KEY = 'live-banner-closed'
const SLIDE_MS = 7000

/**
 * A tall card that flies in at the bottom right of the home page once the
 * visitor scrolls past the hero, cycling through upcoming
 * events, with a "Join live stream" slide first whenever the church is live.
 * Closing it hides it for the rest of the visit (or, for the live slide,
 * until the next stream).
 */
export function EventBanner({ events }: { events: BannerEvent[] }) {
  const pathname = usePathname()
  const live = useLive()
  const [upcoming, setUpcoming] = useState<BannerEvent[]>([])
  const [eventsClosed, setEventsClosed] = useState(true)
  const [liveClosed, setLiveClosed] = useState(true)
  const [ready, setReady] = useState(false)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [reachedEvents, setReachedEvents] = useState(false)
  const { scrollY } = useScroll()

  const eventsSignature = upcoming.map(e => e.slug).join('|')
  const liveSignature = live.on ? live.url + (live.title ?? '') : ''

  // Decide on the client: which events are still ahead, and whether the
  // visitor already closed them. Wait a moment before flying in.
  useEffect(() => {
    localStorage.removeItem('event-banner-closed') // old, permanent close
    const now = Date.now()
    const ahead = events.filter(e => Date.parse(e.end) > now)
    setUpcoming(ahead)
    setEventsClosed(
      sessionStorage.getItem(EVENTS_KEY) === ahead.map(e => e.slug).join('|')
    )
    const timer = setTimeout(() => setReady(true), 2500)
    return () => clearTimeout(timer)
  }, [events])

  useEffect(() => {
    setLiveClosed(
      !live.on || sessionStorage.getItem(LIVE_KEY) === liveSignature
    )
  }, [live.on, liveSignature])

  const slides: ({ kind: 'live' } | { kind: 'event'; event: BannerEvent })[] = [
    ...(live.on && !liveClosed ? [{ kind: 'live' as const }] : []),
    ...(eventsClosed
      ? []
      : upcoming
          .filter(e => pathname !== `/events/${e.slug}`)
          .map(event => ({ kind: 'event' as const, event })))
  ]
  const current = slides[Math.min(index, slides.length - 1)]
  const open =
    ready && pathname === '/' && pastHero && !reachedEvents && slides.length > 0

  useEffect(() => {
    if (!open || paused || slides.length < 2) return
    const timer = setTimeout(
      () => setIndex(i => (i + 1) % slides.length),
      SLIDE_MS
    )
    return () => clearTimeout(timer)
  }, [open, paused, index, slides.length])

  // Only fly in once the visitor has scrolled past the hero, and tuck away
  // again when they return to the top.
  // Once the events section itself comes into view, the banner has done its
  // job: it leaves and stays away for the rest of the page view.
  const checkPosition = (y: number) => {
    const events = document.getElementById('events')
    if (
      events &&
      events.getBoundingClientRect().top < window.innerHeight * 0.75
    )
      setReachedEvents(true)
    setPastHero(y > window.innerHeight * 0.85)
  }
  useMotionValueEvent(scrollY, 'change', checkPosition)
  useEffect(() => {
    setReachedEvents(false)
    checkPosition(window.scrollY)
  }, [pathname])

  const close = () => {
    if (live.on) {
      sessionStorage.setItem(LIVE_KEY, liveSignature)
      setLiveClosed(true)
    }
    sessionStorage.setItem(EVENTS_KEY, eventsSignature)
    setEventsClosed(true)
  }

  const isLive = current?.kind === 'live'

  // The clipping layer keeps the fly-in animation from widening the page on
  // phones (which would push the card off the edge).
  return (
    <div className='pointer-events-none fixed inset-0 z-40 overflow-hidden'>
      <AnimatePresence>
        {open && current && (
          <motion.aside
            aria-label={isLive ? 'Live stream' : 'Upcoming events'}
            initial={{ x: '120%', y: 40, rotate: 8, opacity: 0 }}
            animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            exit={{ x: '120%', rotate: 6, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className='pointer-events-auto absolute right-3 bottom-3 w-[min(13rem,58vw)] sm:w-80 md:right-6 md:bottom-6'
          >
            <div className='relative overflow-hidden bg-white shadow-[0_25px_60px_-15px_rgba(11,37,70,0.55)] ring-1 ring-stone-200'>
              <div
                className={cn(
                  'flex items-center justify-between py-2 pr-2 pl-3 text-white transition-colors sm:px-4 sm:py-2.5',
                  isLive ? 'bg-red-600' : 'bg-brand-gradient'
                )}
              >
                <p className='flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] uppercase sm:text-[11px] sm:tracking-[0.22em]'>
                  {isLive ? (
                    <>
                      <LiveDot /> Live now
                    </>
                  ) : (
                    <>
                      <span className='bg-gold size-2 animate-pulse' />
                      Upcoming event
                    </>
                  )}
                  {slides.length > 1 && (
                    <span className='text-white/70'>
                      · {slides.indexOf(current) + 1}/{slides.length}
                    </span>
                  )}
                </p>
                <button
                  type='button'
                  onClick={close}
                  aria-label='Close'
                  className='-mr-1.5 p-1.5 text-white/80 transition hover:rotate-90 hover:bg-white/15 hover:text-white'
                >
                  <X className='size-4' />
                </button>
              </div>

              <AnimatePresence mode='wait' initial={false}>
                <motion.div
                  key={isLive ? 'live' : current.event.slug}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease }}
                >
                  {isLive ? (
                    <LiveSlide
                      url={live.url}
                      title={live.title}
                      confirmed={live.confirmed}
                    />
                  ) : (
                    <EventSlide event={current.event} />
                  )}
                </motion.div>
              </AnimatePresence>

              {slides.length > 1 && (
                <div className='flex items-center gap-1.5 px-3 pb-3 sm:px-4 sm:pb-4'>
                  {slides.map((s, i) => (
                    <button
                      key={s.kind === 'live' ? 'live' : s.event.slug}
                      type='button'
                      aria-label={`Show ${s.kind === 'live' ? 'live stream' : s.event.title}`}
                      aria-current={s === current}
                      onClick={() => setIndex(i)}
                      className='relative h-1 flex-1 overflow-hidden bg-stone-200'
                    >
                      {s === current && (
                        <motion.span
                          key={`${index}-${paused}`}
                          className={cn(
                            'absolute inset-y-0 left-0',
                            isLive ? 'bg-red-500' : 'bg-gold'
                          )}
                          initial={{ width: '0%' }}
                          animate={{ width: paused ? '0%' : '100%' }}
                          transition={{
                            duration: paused ? 0 : SLIDE_MS / 1000,
                            ease: 'linear'
                          }}
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * Phones get a compact row; larger screens get a tall card with the whole
 * flyer on show.
 */
function EventSlide({ event }: { event: BannerEvent }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className='group flex flex-col p-3 sm:p-4'
    >
      <div
        className={cn(
          'bg-brand-gradient relative w-full shrink-0 overflow-hidden',
          event.portrait
            ? 'aspect-[4/5] max-h-[min(22rem,24vh)] sm:max-h-[min(22rem,42vh)]'
            : 'aspect-video'
        )}
      >
        {event.picture &&
          (event.portrait ? (
            <Image
              src={event.picture}
              alt={`${event.title} flyer`}
              fill
              sizes='(min-width: 640px) 18rem, 13rem'
              className='object-cover object-top transition duration-700 group-hover:scale-105'
            />
          ) : (
            // Calendar images are Google Drive thumbnails.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={event.picture}
              alt=''
              className='size-full object-cover'
            />
          ))}
      </div>
      <div className='flex min-w-0 flex-col pt-3 sm:pt-4'>
        <h2 className='display line-clamp-2 text-lg text-stone-900 sm:text-2xl'>
          {event.title}
        </h2>
        <p className='mt-1 flex items-center gap-1.5 text-xs text-stone-600 sm:mt-1.5 sm:text-sm'>
          <CalendarDays className='text-brand size-4 shrink-0' />
          <span className='truncate'>{event.when}</span>
        </p>
        <span className='bg-brand mt-3 inline-flex items-center justify-center gap-2 py-2.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase sm:mt-4 sm:py-3 sm:text-[11px] sm:tracking-[0.22em]'>
          Read more
          <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
        </span>
      </div>
    </Link>
  )
}

function LiveSlide({
  url,
  title,
  confirmed
}: {
  url: string
  title?: string
  confirmed: boolean
}) {
  return (
    <a
      href={url}
      target='_blank'
      rel='noreferrer'
      className='group flex flex-col p-3 sm:p-4'
    >
      <div className='relative flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-red-600 to-[#0b2546]'>
        <span className='absolute size-16 animate-ping rounded-full bg-white/20' />
        <Radio className='relative size-9 text-white sm:size-12' />
      </div>
      <div className='flex min-w-0 flex-col pt-3 sm:pt-4'>
        <h2 className='display line-clamp-2 text-lg text-stone-900 sm:text-2xl'>
          {confirmed ? 'We’re live on YouTube' : 'We’re gathering now'}
        </h2>
        {title && (
          <p className='mt-1 line-clamp-2 text-xs text-stone-600 sm:text-sm'>
            {title}
          </p>
        )}
        <span className='mt-3 inline-flex items-center justify-center gap-2 bg-red-600 py-2.5 text-[10px] font-bold tracking-[0.2em] text-white uppercase sm:mt-4 sm:py-3 sm:text-[11px] sm:tracking-[0.22em]'>
          Join Live Stream
          <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
        </span>
      </div>
    </a>
  )
}
