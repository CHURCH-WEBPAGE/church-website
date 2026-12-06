import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowDown, ChevronRight } from 'lucide-react'
import { Float, HeroParallax, Reveal, WordReveal } from '@/components/motion'
import { cn } from '@/lib/utils'

const positions = {
  top: 'object-top',
  center: 'object-center',
  bottom: 'object-bottom'
}

/**
 * A full-bleed photo under a dark overlay, with everything anchored to the
 * bottom left: a letter-spaced label, a tall condensed title and square
 * buttons. It sticks to the top of the window so the rest of the page rolls
 * up over it, and the site header floats over it.
 */
export function PageHero({
  title,
  highlight,
  subtitle,
  badge,
  image,
  position = 'center',
  breadcrumb,
  size = 'page',
  note,
  aside,
  children
}: {
  title: string
  /** Part of the title to colour gold. */
  highlight?: string
  subtitle?: string
  /** Small letter-spaced label above the title. */
  badge?: string
  image: string
  position?: keyof typeof positions
  breadcrumb?: { href: string; label: string }
  size?: 'full' | 'page'
  /** A short statement shown at the bottom right (from tablet size). */
  note?: { label: string; text: string }
  /** Extra content for the bottom right, such as service times. */
  aside?: ReactNode
  /** Buttons, shown under the title. */
  children?: ReactNode
}) {
  const full = size === 'full'
  return (
    <section
      className={cn(
        'page-hero grain bg-ink sticky top-0 isolate flex items-end overflow-hidden text-white',
        full ? 'h-svh min-h-[40rem]' : 'min-h-[min(82svh,46rem)]'
      )}
    >
      <HeroParallax
        background={
          <>
            <Image
              src={image}
              alt=''
              fill
              priority
              sizes='100vw'
              className={cn('object-cover', positions[position])}
            />
            {/* Dark from the bottom up so the text reads, with a hint of brand blue. */}
            <div className='from-ink via-ink/45 absolute inset-0 bg-gradient-to-t to-black/30' />
            <div className='absolute inset-0 bg-gradient-to-r from-[#0b2546]/55 to-transparent' />
          </>
        }
        className='container-site relative w-full pt-40 pb-16 md:pb-24'
      >
        {breadcrumb && (
          <Reveal onLoad delay={0.1} y={12}>
            <p className='mb-6 flex items-center gap-1 text-xs font-semibold tracking-[0.25em] text-white/70 uppercase'>
              <Link href={breadcrumb.href} className='hover:text-gold'>
                {breadcrumb.label}
              </Link>
              <ChevronRight className='size-3.5' />
              <span className='text-white'>{title}</span>
            </p>
          </Reveal>
        )}
        {badge && (
          <Reveal onLoad delay={0.15} y={20}>
            <p className='eyebrow eyebrow-light mb-6'>{badge}</p>
          </Reveal>
        )}
        <h1
          className={cn(
            'display max-w-6xl text-balance',
            full
              ? 'text-[17vw] md:text-[11vw] lg:text-[9.5rem]'
              : 'text-[12vw] md:text-7xl lg:text-8xl'
          )}
        >
          <WordReveal onLoad delay={0.25} text={title} highlight={highlight} />
        </h1>
        {subtitle && (
          <Reveal onLoad delay={0.6} y={20}>
            <p className='mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/80'>
              {subtitle}
            </p>
          </Reveal>
        )}
        {(children || note || aside) && (
          <Reveal
            onLoad
            delay={0.8}
            y={20}
            className='mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between'
          >
            <div className='flex flex-wrap gap-3'>{children}</div>
            {(note || aside) && (
              <div className='flex flex-col gap-6 md:items-end md:text-right'>
                {note && (
                  <div className='hidden max-w-sm md:block'>
                    <p className='text-gold text-xs font-semibold tracking-[0.3em] uppercase'>
                      {note.label}
                    </p>
                    <p className='mt-2 text-sm leading-relaxed text-white/80'>
                      {note.text}
                    </p>
                  </div>
                )}
                {aside}
              </div>
            )}
          </Reveal>
        )}
      </HeroParallax>
      {full && (
        <Float
          className='absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block'
          y={8}
          duration={2}
        >
          <ArrowDown className='size-5 text-white/60' aria-hidden />
        </Float>
      )}
    </section>
  )
}

/** Renders `text` with the `highlight` part in the accent colour. */
export function Highlighted({
  text,
  highlight,
  className = 'text-gold'
}: {
  text: string
  highlight?: string
  className?: string
}) {
  const at = highlight ? text.lastIndexOf(highlight) : -1
  if (!highlight || at === -1) return text
  return (
    <>
      {text.slice(0, at)}
      <span className={className}>{highlight}</span>
      {text.slice(at + highlight.length)}
    </>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light = false,
  className
}: {
  eyebrow?: string
  title: string
  highlight?: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-12 max-w-3xl md:mb-16',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <Reveal y={16} scale={0.85}>
          <p className={cn('eyebrow mb-5', light && 'eyebrow-light')}>
            {eyebrow}
          </p>
        </Reveal>
      )}
      <h2
        className={cn('section-title', light ? 'text-white' : 'text-stone-900')}
      >
        <WordReveal
          text={title}
          highlight={highlight}
          highlightClassName={light ? 'text-gold' : 'text-gradient'}
        />
      </h2>
      {description && (
        <Reveal delay={0.25} y={20}>
          <p
            className={cn(
              'mt-5 text-lg leading-relaxed text-pretty',
              light ? 'text-white/80' : 'text-stone-600'
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
