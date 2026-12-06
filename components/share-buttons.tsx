'use client'

import { useState } from 'react'
import { Check, Link2, Share2 } from 'lucide-react'
import { SocialIcon } from '@/components/social-icon'
import { cn } from '@/lib/utils'

/**
 * Share the current page. Shared links show the page's preview image, title
 * and description (set with pageMetadata).
 */
export function ShareButtons({
  title,
  text,
  light = false,
  className
}: {
  title: string
  text?: string
  light?: boolean
  className?: string
}) {
  const [copied, setCopied] = useState(false)
  const url = () => window.location.href.split('#')[0]
  const message = () => `${title}${text ? `\n${text}` : ''}\n${url()}`

  const copy = async () => {
    await navigator.clipboard.writeText(url())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const button = cn(
    'flex size-11 items-center justify-center transition hover:-translate-y-0.5',
    light
      ? 'bg-white/10 text-white ring-1 ring-white/25 hover:bg-white hover:text-brand-dark'
      : 'text-brand ring-1 ring-stone-200 hover:bg-brand hover:text-white'
  )

  return (
    <div className={cn('flex flex-wrap items-center gap-2.5', className)}>
      <span
        className={cn(
          'mr-1 text-sm font-medium',
          light ? 'text-white/80' : 'text-stone-600'
        )}
      >
        Share:
      </span>
      <a
        className={button}
        aria-label='Share on WhatsApp'
        target='_blank'
        rel='noreferrer'
        href='https://wa.me/'
        onClick={e => {
          e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(message())}`
        }}
      >
        <SocialIcon type='whatsapp' className='size-5' />
      </a>
      <a
        className={button}
        aria-label='Share on Facebook'
        target='_blank'
        rel='noreferrer'
        href='https://www.facebook.com/sharer/sharer.php'
        onClick={e => {
          e.currentTarget.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url())}`
        }}
      >
        <SocialIcon type='facebook' className='size-5' />
      </a>
      <button
        type='button'
        className={button}
        aria-label={copied ? 'Link copied' : 'Copy link'}
        onClick={copy}
      >
        {copied ? <Check className='size-5' /> : <Link2 className='size-5' />}
      </button>
      <button
        type='button'
        className={button}
        aria-label='More ways to share'
        onClick={() =>
          navigator.share
            ? navigator.share({ title, text, url: url() }).catch(() => {})
            : copy()
        }
      >
        <Share2 className='size-5' />
      </button>
      <span role='status' className='sr-only'>
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  )
}
