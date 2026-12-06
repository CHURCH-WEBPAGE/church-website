import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Clock,
  MapPin
} from 'lucide-react'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { formatDay, formatShortDay, formatTime, getEvents } from '@/lib/events'
import { eventCalendarLink } from '@/lib/schedule'
import { Stagger, StaggerItem } from '@/components/motion'

export const metadata: Metadata = pageMetadata({
  title: 'Events',
  description:
    'Stay connected and up to date with upcoming events at Foursquare Gospel Church VGC.',
  path: '/events',
  image: '/images/share/events.jpg'
})

export const revalidate = 3600

export default async function EventsPage() {
  const { events, calendarOk } = await getEvents()

  return (
    <>
      <PageHero
        badge='Events'
        title='What’s happening'
        highlight='happening'
        subtitle='Stay connected and up to date with happening events in the Foursquare Gospel Church.'
        image='/images/departments/events.webp'
      />

      <section className='section'>
        <div className='container-site'>
          <SectionHeading
            align='left'
            eyebrow='Don’t miss it'
            title='Upcoming Events'
            highlight='Events'
          />

          {!events.length ? (
            <p className='text-lg text-stone-600 italic'>
              {calendarOk
                ? 'There are no events right now, please check back later.'
                : 'We couldn’t load events just now. Please check back later.'}
            </p>
          ) : (
            <Stagger
              as='ul'
              className='grid gap-8 md:grid-cols-2 lg:grid-cols-3'
            >
              {events.map(e => (
                <StaggerItem
                  as='li'
                  lift
                  key={e.slug}
                  className='group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-stone-200'
                >
                  <Link
                    href={`/events/${e.slug}`}
                    className='bg-brand-gradient relative block overflow-hidden'
                  >
                    {e.flyer ? (
                      <Image
                        src={e.flyer}
                        alt={`${e.title} flyer`}
                        width={1080}
                        height={1350}
                        sizes='(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'
                        className='aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105'
                      />
                    ) : e.image ? (
                      // Calendar images are Google Drive thumbnails.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={e.image}
                        alt=''
                        loading='lazy'
                        className='aspect-video w-full object-cover transition duration-700 group-hover:scale-105'
                      />
                    ) : (
                      <div className='flex aspect-video items-center justify-center'>
                        <CalendarDays className='text-gold size-14' />
                      </div>
                    )}
                    <span className='bg-gold absolute top-4 left-4 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-stone-900 uppercase'>
                      {formatShortDay.format(new Date(e.start))}
                    </span>
                  </Link>
                  <div className='flex flex-1 flex-col gap-2 p-6'>
                    <h3 className='font-display text-xl font-bold'>
                      <Link
                        href={`/events/${e.slug}`}
                        className='hover:text-brand'
                      >
                        {e.title}
                      </Link>
                    </h3>
                    {e.summary && (
                      <p className='line-clamp-3 text-sm leading-relaxed text-stone-600'>
                        {e.summary}
                      </p>
                    )}
                    <p className='mt-2 flex items-center gap-2 text-sm text-stone-600'>
                      <CalendarDays className='size-4 shrink-0' />
                      {formatDay.format(new Date(e.start))}
                    </p>
                    {!e.allDay && (
                      <p className='flex items-center gap-2 text-sm text-stone-600'>
                        <Clock className='size-4 shrink-0' />
                        {formatTime.format(new Date(e.start))} to{' '}
                        {formatTime.format(new Date(e.end))}
                      </p>
                    )}
                    {e.location && (
                      <p className='flex items-start gap-2 text-sm text-stone-600'>
                        <MapPin className='mt-0.5 size-4 shrink-0' />
                        <span className='line-clamp-2'>{e.location}</span>
                      </p>
                    )}
                    <div className='mt-auto flex flex-wrap gap-2 pt-5'>
                      <Link
                        href={`/events/${e.slug}`}
                        className='btn-primary group/btn'
                      >
                        Read more
                        <ArrowRight className='size-4 transition-transform group-hover/btn:translate-x-1' />
                      </Link>
                      <a
                        href={eventCalendarLink({
                          name: e.title,
                          location: e.location,
                          start: e.start,
                          end: e.end
                        })}
                        target='_blank'
                        rel='noreferrer'
                        className='btn-outline'
                        aria-label={`Add ${e.title} to Google Calendar`}
                      >
                        <CalendarPlus className='size-4' />
                      </a>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>
    </>
  )
}
