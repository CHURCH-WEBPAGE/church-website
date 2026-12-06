'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll
} from 'motion/react'
import { ArrowRight, Menu, MonitorPlay, X } from 'lucide-react'
import { LiveDot, useLive } from '@/components/live-status'
import { ease } from '@/components/motion'
import { NextServiceTicker } from '@/components/next-service-countdown'
import { mainNav, site } from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * Sits transparently over each page's dark hero, then turns solid white once
 * the visitor scrolls (or opens the mobile menu). It tucks away while
 * scrolling down and slides back when scrolling up.
 */
export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const live = useLive()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => setScrolled(window.scrollY > 24), [])

  const lastY = useRef(0)
  useMotionValueEvent(scrollY, 'change', y => {
    const delta = y - lastY.current
    lastY.current = y
    setScrolled(y > 24)
    if (Math.abs(delta) > 2) setHidden(delta > 0 && y > 400)
  })

  const solid = scrolled || open
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid
          ? 'bg-white/95 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      )}
    >
      {/* Slim top bar while over the hero (large screens). */}
      <div
        className={cn(
          'hidden overflow-hidden border-b transition-all duration-500 lg:block',
          solid
            ? 'max-h-0 border-transparent opacity-0'
            : 'max-h-10 border-white/10 opacity-100'
        )}
      >
        <div className='container-site flex h-10 items-center justify-between gap-6 text-[0.68rem] font-semibold tracking-[0.25em] text-white/70 uppercase'>
          <NextServiceTicker />
          <div className='flex gap-6'>
            <a
              href={site.liveStream}
              target='_blank'
              rel='noreferrer'
              className='hover:text-gold'
            >
              Watch Online
            </a>
            <Link href='/contact' className='hover:text-gold'>
              Plan a Visit
            </Link>
            <Link href='/give' className='hover:text-gold'>
              Give
            </Link>
          </div>
        </div>
      </div>

      <div className='container-site flex h-20 items-center justify-between gap-6'>
        <Link
          href='/'
          aria-label={`${site.name} home`}
          className='relative shrink-0'
        >
          <Image
            src={solid ? '/images/logo.png' : '/images/logo-light.png'}
            alt='Foursquare Gospel Church VGC'
            width={753}
            height={220}
            priority
            className='h-11 w-auto sm:h-12'
          />
        </Link>

        <nav aria-label='Main' className='hidden items-center gap-1 lg:flex'>
          {live.on ? (
            <a
              href={live.url}
              target='_blank'
              rel='noreferrer'
              title={live.title}
              className='mr-2 flex items-center gap-2.5 bg-red-600 px-4 py-2.5 text-[11px] font-bold tracking-[0.18em] text-white uppercase shadow-lg shadow-red-600/30 transition hover:bg-red-700'
            >
              <LiveDot /> Live · Join Stream
            </a>
          ) : (
            <a
              href={site.liveStream}
              target='_blank'
              rel='noreferrer'
              className={cn(
                'flex items-center gap-2 px-3 py-2 text-[13px] font-semibold tracking-[0.2em] uppercase transition xl:px-4',
                solid
                  ? 'hover:text-brand text-stone-700'
                  : 'text-white/90 hover:text-white'
              )}
            >
              <MonitorPlay className='size-5' /> Online
            </a>
          )}
          {mainNav.map(item => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative px-3 py-2 text-[13px] font-semibold tracking-[0.2em] uppercase transition xl:px-4',
                  solid
                    ? 'hover:text-brand text-stone-700'
                    : 'text-white/90 hover:text-white',
                  active && (solid ? 'text-brand' : 'text-gold')
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId='nav-underline'
                    className='bg-gold absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full xl:inset-x-4'
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className='flex items-center gap-2'>
          {live.on && (
            <a
              href={live.url}
              target='_blank'
              rel='noreferrer'
              aria-label='We are live: join the live stream'
              className='flex items-center gap-1.5 bg-red-600 px-3 py-2 text-[11px] font-bold tracking-[0.18em] text-white lg:hidden'
            >
              <LiveDot /> LIVE
            </a>
          )}
          <Link
            href='/give'
            className='btn-gold group hidden min-w-40 justify-between sm:inline-flex'
          >
            Give
            <ArrowRight className='size-4 transition-transform duration-300 group-hover:translate-x-1.5' />
          </Link>
          <button
            type='button'
            className={cn(
              'p-2 lg:hidden',
              solid ? 'text-stone-900' : 'text-white'
            )}
            aria-expanded={open}
            aria-controls='mobile-nav'
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(o => !o)}
          >
            {open ? <X className='size-6' /> : <Menu className='size-6' />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id='mobile-nav'
            aria-label='Main'
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className='overflow-hidden border-t border-stone-200 bg-white lg:hidden'
          >
            <motion.ul
              className='container-site flex flex-col py-3'
              initial='hidden'
              animate='show'
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {[...mainNav, { href: '/contact', label: 'Contact us' }].map(
                item => (
                  <motion.li
                    key={item.href}
                    variants={{
                      hidden: { opacity: 0, x: -24 },
                      show: { opacity: 1, x: 0 }
                    }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'display block py-2.5 text-3xl text-stone-900',
                        isActive(item.href) && 'text-brand'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                )
              )}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  show: { opacity: 1, x: 0 }
                }}
              >
                <a
                  href={live.on ? live.url : site.liveStream}
                  target='_blank'
                  rel='noreferrer'
                  className={cn(
                    'flex items-center gap-2 py-3 text-xs font-semibold tracking-[0.25em] uppercase',
                    live.on ? 'text-red-600' : 'text-stone-800'
                  )}
                >
                  {live.on ? (
                    <>
                      <LiveDot className='bg-red-600' /> LIVE · Join Live Stream
                    </>
                  ) : (
                    <>
                      <MonitorPlay className='size-5' /> Watch online
                    </>
                  )}
                </a>
              </motion.li>
              <motion.li
                className='pt-3 pb-2'
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0 }
                }}
              >
                <Link
                  href='/give'
                  className='btn-gold group w-full justify-between'
                >
                  Give
                  <ArrowRight className='size-5 transition-transform group-hover:translate-x-1.5' />
                </Link>
              </motion.li>
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
