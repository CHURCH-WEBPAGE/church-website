'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { ease } from '@/components/motion'
import { cn } from '@/lib/utils'

export type GalleryAlbum = { key: string; label: string; count: number }

type Photo = { src: string; album: string; label: string; n: number }

// A repeating mix of shapes, so the masonry grid has some rhythm.
const shapes = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]']

/** Filterable, animated photo wall with a full-screen viewer. */
export function GalleryBrowser({ albums }: { albums: GalleryAlbum[] }) {
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState<number | null>(null)

  const all = useMemo<Photo[]>(
    () =>
      albums.flatMap(a =>
        Array.from({ length: a.count }, (_, i) => ({
          src: `/images/gallery/${a.key}/${i + 1}.webp`,
          album: a.key,
          label: a.label,
          n: i + 1
        }))
      ),
    [albums]
  )
  const photos = filter === 'all' ? all : all.filter(p => p.album === filter)

  const step = useCallback(
    (d: number) =>
      setOpen(i => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length]
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, step])

  const current = open === null ? null : photos[open]

  return (
    <>
      <LayoutGroup>
        <div
          role='tablist'
          aria-label='Albums'
          className='mb-12 flex flex-wrap justify-center gap-2'
        >
          {[{ key: 'all', label: 'All', count: all.length }, ...albums].map(
            a => {
              const active = filter === a.key
              return (
                <button
                  key={a.key}
                  type='button'
                  role='tab'
                  aria-selected={active}
                  onClick={() => setFilter(a.key)}
                  className={cn(
                    'relative px-5 py-3 text-[11px] font-bold tracking-[0.22em] uppercase transition',
                    active
                      ? 'text-white'
                      : 'text-stone-700 ring-1 ring-stone-200 hover:ring-stone-400'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId='album-pill'
                      className='bg-brand absolute inset-0'
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32
                      }}
                    />
                  )}
                  <span className='relative'>
                    {a.label}{' '}
                    <span className={active ? 'text-gold' : 'text-stone-400'}>
                      {a.count}
                    </span>
                  </span>
                </button>
              )
            }
          )}
        </div>

        <motion.ul layout className='columns-2 gap-3 md:columns-3 lg:columns-4'>
          <AnimatePresence mode='popLayout'>
            {photos.map((p, i) => (
              <motion.li
                key={p.src}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, ease, delay: (i % 8) * 0.04 }}
                className='mb-3 break-inside-avoid'
              >
                <button
                  type='button'
                  onClick={() => setOpen(i)}
                  aria-label={`Open ${p.label} photo ${p.n}`}
                  className={cn(
                    'group relative block w-full overflow-hidden rounded-xl bg-stone-200',
                    shapes[(p.n + p.album.length) % shapes.length]
                  )}
                >
                  <Image
                    src={p.src}
                    alt=''
                    fill
                    sizes='(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw'
                    className='object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1'
                  />
                  <span className='absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition duration-500 group-hover:opacity-100'>
                    <span className='translate-y-3 text-sm font-semibold text-white transition duration-500 group-hover:translate-y-0'>
                      {p.label}
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>

      <AnimatePresence>
        {current && (
          <motion.div
            role='dialog'
            aria-modal='true'
            aria-label={`${current.label}, photo ${current.n}`}
            className='fixed inset-0 z-[70] flex items-center justify-center bg-black/95'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={e => e.target === e.currentTarget && setOpen(null)}
          >
            <AnimatePresence mode='wait'>
              <motion.div
                key={current.src}
                className='relative h-[80dvh] w-[92vw]'
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease }}
              >
                <Image
                  src={current.src}
                  alt={`${current.label}, photo ${current.n}`}
                  fill
                  sizes='92vw'
                  className='object-contain'
                />
              </motion.div>
            </AnimatePresence>
            <p className='absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-white/70'>
              {current.label} · {(open ?? 0) + 1} / {photos.length}
            </p>
            <button
              type='button'
              autoFocus
              onClick={() => setOpen(null)}
              aria-label='Close'
              className='absolute top-5 right-5 bg-white/10 p-3 text-white hover:bg-white/20'
            >
              <X className='size-6' />
            </button>
            <button
              type='button'
              onClick={() => step(-1)}
              aria-label='Previous photo'
              className='absolute left-3 bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6'
            >
              <ChevronLeft className='size-6' />
            </button>
            <button
              type='button'
              onClick={() => step(1)}
              aria-label='Next photo'
              className='absolute right-3 bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6'
            >
              <ChevronRight className='size-6' />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
