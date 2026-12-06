'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Shows the video thumbnail and only loads YouTube's player when clicked. */
export function YouTubeEmbed({
  id,
  title,
  className
}: {
  id: string
  title: string
  className?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div
      className={cn(
        'relative aspect-video overflow-hidden rounded-lg bg-black',
        className
      )}
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
          className='absolute inset-0 size-full'
        />
      ) : (
        <button
          type='button'
          onClick={() => setPlaying(true)}
          className='group absolute inset-0'
          aria-label={`Play: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=''
            fill
            sizes='(min-width: 768px) 50vw, 100vw'
            className='object-cover opacity-90 transition group-hover:opacity-100'
          />
          <span className='absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg transition group-hover:scale-110'>
            <Play className='size-7 fill-current' />
          </span>
        </button>
      )}
    </div>
  )
}
