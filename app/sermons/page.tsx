import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import {
  ArrowRight,
  CalendarDays,
  Download,
  Music,
  PlayCircle
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { YouTubeEmbed } from '@/components/youtube-embed'
import { getLatestSermons } from '@/lib/google'
import { site } from '@/lib/site'
import { Stagger, StaggerItem } from '@/components/motion'

export const metadata: Metadata = pageMetadata({
  title: 'Sermons',
  description:
    'Watch and listen to recent sermons from Foursquare Gospel Church VGC, and download sermon outlines.',
  path: '/sermons',
  image: '/images/share/sermons.jpg'
})

export const revalidate = 3600

const dateFmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
})

export default async function SermonsPage() {
  const sermons = await getLatestSermons()

  return (
    <>
      <PageHero
        title='Listen to Sermons'
        highlight='Sermons'
        badge='Watch · Listen · Download'
        subtitle='Relive and catch up on sermons from previous weeks.'
        image='/images/backgrounds/sermons-hero.webp'
      >
        <div className='mt-10 flex flex-wrap gap-3'>
          <a
            href={site.youtube}
            target='_blank'
            rel='noreferrer'
            className='btn-gold'
          >
            <PlayCircle className='size-5' /> Watch Latest Sermon
          </a>
          <a
            href={site.podcast}
            target='_blank'
            rel='noreferrer'
            className='btn-gold'
          >
            <Music className='size-5' /> Listen to Latest Sermon
          </a>
        </div>
      </PageHero>

      <section className='section bg-stone-50'>
        <div className='container-site'>
          <div className='mb-10 flex flex-wrap items-center justify-between gap-4'>
            <h2 className='section-title'>Past Sermons</h2>
            <a
              href={site.sermonOutlines}
              target='_blank'
              rel='noreferrer'
              className='btn-outline'
            >
              <Download className='size-4' /> Download Sermon Outlines
            </a>
          </div>

          {!sermons?.length ? (
            <p className='text-lg text-stone-600 italic'>
              We couldn’t load the latest sermons just now. You can watch them
              all on our YouTube channel.
            </p>
          ) : (
            <Stagger
              as='ul'
              className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'
            >
              {sermons.map(s => (
                <StaggerItem
                  as='li'
                  lift
                  key={s.id}
                  className='overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200'
                >
                  <YouTubeEmbed id={s.id} title={s.title} />
                  <div className='p-5'>
                    <p className='flex items-center gap-2 text-sm text-stone-500'>
                      <CalendarDays className='size-4' />
                      {dateFmt.format(new Date(s.publishedAt))}
                    </p>
                    <h3 className='mt-2 leading-snug font-semibold'>
                      {s.title}
                    </h3>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          )}

          <div className='mt-12 text-center'>
            <a
              href={site.youtube}
              target='_blank'
              rel='noreferrer'
              className='btn-primary'
            >
              See all Sermons <ArrowRight className='size-4' />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
