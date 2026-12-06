'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SectionHeading } from '@/components/page-hero'
import { Stagger, StaggerItem } from '@/components/motion'

/** A photo grid that opens a full-screen viewer, with arrow-key navigation. */
export function Gallery({
  title,
  folder,
  count
}: {
  title: string
  folder: string
  count: number
}) {
  const images = Array.from(
    { length: count },
    (_, i) => `/images/gallery/${folder}/${i + 1}.webp`
  )
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)

  const show = (i: number) => {
    setIndex(i)
    dialogRef.current?.showModal()
  }
  const step = useCallback(
    (delta: number) =>
      setIndex(i => (i === null ? i : (i + delta + count) % count)),
    [count]
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, step])

  return (
    <section className='py-20'>
      <SectionHeading eyebrow='Gallery' title={title} />
      <Stagger as='ul' className='grid grid-cols-2 gap-1 px-1 md:grid-cols-4'>
        {images.map((src, i) => (
          <StaggerItem as='li' key={src}>
            <button
              type='button'
              onClick={() => show(i)}
              className='group relative block aspect-[4/3] w-full overflow-hidden bg-stone-200'
              aria-label={`Open photo ${i + 1} of ${count}`}
            >
              <Image
                src={src}
                alt=''
                fill
                sizes='(min-width: 768px) 25vw, 50vw'
                className='object-cover transition duration-500 group-hover:scale-105'
              />
            </button>
          </StaggerItem>
        ))}
      </Stagger>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => setIndex(null)}
        className='m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 backdrop:bg-black'
      >
        {index !== null && (
          <div className='relative flex h-full items-center justify-center'>
            <Image
              src={images[index]}
              alt={`${title}, photo ${index + 1} of ${count}`}
              fill
              sizes='100vw'
              className='object-contain p-4 sm:p-12'
            />
            <p className='absolute top-4 left-4 text-sm text-stone-300'>
              {index + 1} / {count}
            </p>
            <button
              type='button'
              onClick={() => dialogRef.current?.close()}
              aria-label='Close'
              className='absolute top-3 right-3 p-2 text-white hover:bg-white/10'
            >
              <X className='size-7' />
            </button>
            <button
              type='button'
              onClick={() => step(-1)}
              aria-label='Previous photo'
              className='absolute left-2 bg-black/40 p-2 text-white hover:bg-white/10'
            >
              <ChevronLeft className='size-8' />
            </button>
            <button
              type='button'
              onClick={() => step(1)}
              aria-label='Next photo'
              className='absolute right-2 bg-black/40 p-2 text-white hover:bg-white/10'
            >
              <ChevronRight className='size-8' />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
