'use client'

import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type Variants
} from 'motion/react'
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode
} from 'react'
import { cn } from '@/lib/utils'

/** Smooth "ease out expo"-ish curve used across the site. */
export const ease = [0.22, 1, 0.36, 1] as const

/** Honour the visitor's "reduce motion" setting everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion='user'>{children}</MotionConfig>
}

type Tag = 'div' | 'li' | 'section' | 'p' | 'span' | 'ul' | 'h2' | 'article'

/** Fades and slides its content in when it scrolls into view. */
export function Reveal({
  children,
  className,
  as = 'div',
  delay = 0,
  x = 0,
  y = 40,
  scale = 1,
  duration = 0.8,
  onLoad = false
}: {
  children: ReactNode
  className?: string
  as?: Tag
  delay?: number
  x?: number
  y?: number
  scale?: number
  duration?: number
  /** Animate straight away (page load) instead of waiting to be scrolled to. */
  onLoad?: boolean
}) {
  const Comp = motion[as] as typeof motion.div
  const shown = { opacity: 1, x: 0, y: 0, scale: 1 }
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, x, y, scale }}
      {...(onLoad
        ? { animate: shown }
        : {
            whileInView: shown,
            viewport: { once: true, margin: '0px 0px -80px 0px' }
          })}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Comp>
  )
}

const staggerParent: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } })
}

const staggerChild: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease }
  }
}

/** Reveals its `StaggerItem` children one after another. */
export function Stagger({
  children,
  className,
  as = 'div',
  stagger = 0.12
}: {
  children: ReactNode
  className?: string
  as?: Tag
  stagger?: number
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      variants={staggerParent}
      custom={stagger}
      initial='hidden'
      whileInView='show'
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
    >
      {children}
    </Comp>
  )
}

export function StaggerItem({
  children,
  className,
  as = 'div',
  lift = false
}: {
  children: ReactNode
  className?: string
  as?: Tag
  /** Rise a little on hover. */
  lift?: boolean
}) {
  const Comp = motion[as] as typeof motion.div
  return (
    <Comp
      className={className}
      variants={staggerChild}
      whileHover={
        lift
          ? { y: -10, transition: { type: 'spring', stiffness: 300 } }
          : undefined
      }
    >
      {children}
    </Comp>
  )
}

/** A heading whose words rise into place one by one. */
export function WordReveal({
  text,
  highlight,
  highlightClassName = 'text-gold',
  delay = 0,
  onLoad = false
}: {
  text: string
  highlight?: string
  highlightClassName?: string
  delay?: number
  onLoad?: boolean
}) {
  const at = highlight ? text.lastIndexOf(highlight) : -1
  const parts =
    at === -1 || !highlight
      ? [{ text, hl: false }]
      : [
          { text: text.slice(0, at), hl: false },
          { text: highlight, hl: true },
          { text: text.slice(at + highlight.length), hl: false }
        ]
  const words = parts.flatMap(p =>
    p.text
      .split(/\s+/)
      .filter(Boolean)
      .map(w => ({ w, hl: p.hl }))
  )
  const play = onLoad
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true } }

  return (
    <motion.span
      initial='hidden'
      {...play}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden
          className='inline-block overflow-hidden pb-[0.12em] align-top'
        >
          <motion.span
            className={cn('inline-block', word.hl && highlightClassName)}
            variants={{
              hidden: { y: '110%', rotate: 6 },
              show: {
                y: 0,
                rotate: 0,
                transition: { duration: 0.9, ease }
              }
            }}
          >
            {word.w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  )
}

/** Gold reading-progress bar across the very top of the window. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className='bg-gold fixed inset-x-0 top-0 z-[60] h-1 origin-left'
    />
  )
}

/**
 * The moving parts of a sticky hero: as the page scrolls the photo slowly
 * zooms and darkens while the text drifts up and fades, so the next section
 * looks like it is rolling over the top.
 */
export function HeroParallax({
  background,
  children,
  className
}: {
  background: ReactNode
  children: ReactNode
  className?: string
}) {
  const { scrollY } = useScroll()
  const scale = useTransform(scrollY, [0, 900], [1.08, 1.3])
  const bgY = useTransform(scrollY, [0, 900], [0, 120])
  const shade = useTransform(scrollY, [0, 700], [0, 0.6])
  const y = useTransform(scrollY, [0, 700], [0, -140])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])

  return (
    <>
      <motion.div
        aria-hidden
        className='absolute inset-0 -z-20'
        initial={{ scale: 1.25 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <motion.div className='absolute inset-0' style={{ scale, y: bgY }}>
          {background}
        </motion.div>
        <motion.div
          className='absolute inset-0 bg-black'
          style={{ opacity: shade }}
        />
      </motion.div>
      <motion.div className={className} style={{ y, opacity }}>
        {children}
      </motion.div>
    </>
  )
}

/**
 * A strip of cards that glides sideways forever. Scrolling the page speeds
 * it up and scrolling back up reverses it. Hovering pauses it.
 */
export function Marquee({
  children,
  speed = 3,
  reverse = false,
  className
}: {
  children: ReactNode
  /** Percent of the strip per second. */
  speed?: number
  reverse?: boolean
  className?: string
}) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const smoothVelocity = useSpring(useVelocity(scrollY), {
    damping: 50,
    stiffness: 400
  })
  const boost = useTransform(smoothVelocity, [-1000, 0, 1000], [-4, 0, 4], {
    clamp: false
  })
  const x = useTransform(baseX, v => `${wrap(-50, 0, v)}%`)
  const direction = useRef(reverse ? 1 : -1)
  const paused = useRef(false)

  useAnimationFrame((_, delta) => {
    if (reduce || paused.current) return
    const b = boost.get()
    if (b < 0) direction.current = reverse ? -1 : 1
    else if (b > 0) direction.current = reverse ? 1 : -1
    const move = direction.current * speed * (delta / 1000)
    baseX.set(baseX.get() + move + move * Math.abs(b))
  })

  return (
    <div
      className={cn('overflow-hidden', reduce && 'overflow-x-auto', className)}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
    >
      <motion.div className='flex w-max' style={{ x: reduce ? 0 : x }}>
        <div className='flex shrink-0'>{children}</div>
        <div className='flex shrink-0' aria-hidden inert>
          {children}
        </div>
      </motion.div>
    </div>
  )
}

const useIsoLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Turns vertical scrolling into a sideways ride: the section pins to the
 * screen while its row of cards slides across, on phones and desktops.
 */
export function HorizontalScroll({
  children,
  header,
  className
}: {
  children: ReactNode
  header?: ReactNode
  className?: string
}) {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({
    target: outer,
    offset: ['start start', 'end end']
  })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const springX = useSpring(x, { stiffness: 200, damping: 40 })

  useIsoLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () =>
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div
      ref={outer}
      className={cn('relative', className)}
      style={{ height: `calc(100dvh + ${distance}px)` }}
    >
      <div className='sticky top-0 flex h-dvh flex-col justify-center overflow-hidden py-20'>
        {header}
        <motion.div ref={track} style={{ x: springX }} className='flex w-max'>
          {children}
        </motion.div>
      </div>
    </div>
  )
}

/** Gently bobs up and down, forever. */
export function Float({
  children,
  className,
  y = 14,
  duration = 5,
  delay = 0
}: {
  children?: ReactNode
  className?: string
  y?: number
  duration?: number
  delay?: number
}) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -y, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

/** Turns slowly, forever (for decorative watermarks). */
export function Spin({
  children,
  className,
  duration = 60
}: {
  children: ReactNode
  className?: string
  duration?: number
}) {
  return (
    <motion.div
      aria-hidden
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    >
      {children}
    </motion.div>
  )
}

/** Springs into a jaunty tilt when it scrolls into view. */
export function TiltIn({
  children,
  className,
  rotate = -4
}: {
  children: ReactNode
  className?: string
  rotate?: number
}) {
  return (
    <motion.span
      className={className}
      initial={{ rotate: 18, scale: 0.4, opacity: 0 }}
      whileInView={{ rotate, scale: 1, opacity: 1 }}
      whileHover={{ rotate: rotate + 6, scale: 1.06 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 220, damping: 12, delay: 0.3 }}
    >
      {children}
    </motion.span>
  )
}

/**
 * Draws an SVG arc as it scrolls into view (used for the rings around the
 * pastor's photo).
 */
export function DrawRing({
  className,
  stroke,
  width = 10,
  from = 0,
  length = 0.75,
  delay = 0,
  radius = 46
}: {
  className?: string
  stroke: string
  width?: number
  /** Where the arc starts, in turns from the top. */
  from?: number
  length?: number
  delay?: number
  radius?: number
}) {
  return (
    <svg
      aria-hidden
      viewBox='0 0 100 100'
      className={className}
      style={{ rotate: `${from * 360 - 90}deg` }}
    >
      <motion.circle
        cx='50'
        cy='50'
        r={radius}
        fill='none'
        stroke={stroke}
        strokeWidth={width / 4}
        strokeLinecap='round'
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: length }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, delay, ease }}
      />
    </svg>
  )
}
