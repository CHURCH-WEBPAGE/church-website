import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  CalendarDays,
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  MonitorPlay
} from 'lucide-react'
import { EventCountdown } from '@/components/event-countdown'
import {
  Float,
  Reveal,
  Stagger,
  StaggerItem,
  TiltIn,
  WordReveal
} from '@/components/motion'
import { ShareButtons } from '@/components/share-buttons'
import { featuredEvents } from '@/lib/content/events'
import { formatDay, formatTime, getEvent, getEvents } from '@/lib/events'
import { pageMetadata } from '@/lib/metadata'
import { eventCalendarLink } from '@/lib/schedule'
import { site } from '@/lib/site'

// Calendar events can appear at any time, so unknown slugs are looked up on demand.
export const revalidate = 3600

export function generateStaticParams() {
  return featuredEvents.map(e => ({ slug: e.slug }))
}

export async function generateMetadata({
  params
}: PageProps<'/events/[slug]'>): Promise<Metadata> {
  const event = await getEvent((await params).slug)
  if (!event) return {}
  const when = `${formatDay.format(new Date(event.start))}${event.allDay ? '' : `, ${formatTime.format(new Date(event.start))}`}`
  // Featured summaries already mention the date; calendar ones may not.
  const description = (
    event.featured ? event.summary : `${when}. ${event.summary}`
  ).slice(0, 300)
  const card = event.featured?.shareImage
  return pageMetadata({
    title: event.title,
    description,
    path: `/events/${event.slug}`,
    type: 'article',
    ...(card
      ? { image: card, imageAlt: `${event.title}, ${when}` }
      : event.flyer
        ? {
            images: [
              {
                url: event.flyer,
                width: 1080,
                height: 1350,
                alt: `${event.title} flyer`
              }
            ]
          }
        : event.image
          ? {
              images: [
                {
                  url: event.image,
                  width: 1200,
                  height: 630,
                  alt: event.title
                }
              ]
            }
          : { image: '/images/share/events.jpg' })
  })
}

export default async function EventPage({
  params
}: PageProps<'/events/[slug]'>) {
  const event = await getEvent((await params).slug)
  if (!event) notFound()

  const start = new Date(event.start)
  const end = new Date(event.end)
  const featured = event.featured
  const { events } = await getEvents()
  const others = events.filter(e => e.slug !== event.slug).slice(0, 3)
  const paragraphs = featured?.body ?? event.description?.split('\n') ?? []
  const picture = event.flyer ?? event.image

  return (
    <>
      <section className='bg-brand-gradient relative overflow-hidden pt-32 pb-20 text-white md:pt-36 md:pb-28'>
        <Float
          className='bg-gold/25 absolute -top-24 right-[10%] size-96 rounded-full blur-3xl'
          y={30}
          duration={9}
        />
        <div className='container-site relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16'>
          <div>
            <Reveal onLoad y={12}>
              <Link
                href='/events'
                className='inline-flex items-center gap-2 text-sm text-white/75 hover:text-white'
              >
                <ArrowLeft className='size-4' /> All events
              </Link>
            </Reveal>
            <Reveal onLoad delay={0.1} y={16} scale={0.85}>
              <p className='eyebrow eyebrow-light mt-7'>
                {Date.now() > end.getTime() ? 'Past event' : 'Upcoming event'}
              </p>
            </Reveal>
            <h1 className='display mt-6 text-5xl text-balance sm:text-6xl lg:text-7xl'>
              <WordReveal onLoad delay={0.2} text={event.title} />
            </h1>
            <Reveal onLoad delay={0.5}>
              <p className='mt-6 max-w-xl text-lg leading-relaxed text-white/85'>
                {event.summary}
              </p>
            </Reveal>

            <Stagger className='mt-8 space-y-3 text-white/90' stagger={0.1}>
              <StaggerItem className='flex items-center gap-3'>
                <CalendarDays className='text-gold size-5 shrink-0' />
                {formatDay.format(start)}
              </StaggerItem>
              {!event.allDay && (
                <StaggerItem className='flex items-center gap-3'>
                  <Clock className='text-gold size-5 shrink-0' />
                  {formatTime.format(start)} to {formatTime.format(end)} (WAT)
                </StaggerItem>
              )}
              {event.location && (
                <StaggerItem className='flex items-start gap-3'>
                  <MapPin className='text-gold mt-0.5 size-5 shrink-0' />
                  {event.location}
                </StaggerItem>
              )}
            </Stagger>

            <Reveal onLoad delay={0.7} className='mt-9'>
              <EventCountdown start={event.start} end={event.end} />
            </Reveal>

            <Reveal onLoad delay={0.85} className='mt-9 flex flex-wrap gap-3'>
              <a
                href={eventCalendarLink({
                  name: event.title,
                  location: event.location,
                  start: event.start,
                  end: event.end
                })}
                target='_blank'
                rel='noreferrer'
                className='btn-gold'
              >
                <CalendarPlus className='size-4' /> Add to Calendar
              </a>
              <a
                href={site.mapsUrl}
                target='_blank'
                rel='noreferrer'
                className='btn-outline-light'
              >
                <MapPin className='size-4' /> Get Directions
              </a>
            </Reveal>
            <Reveal onLoad delay={1}>
              <ShareButtons
                light
                className='mt-8'
                title={event.title}
                text={`${formatDay.format(start)}${event.allDay ? '' : `, ${formatTime.format(start)}`}`}
              />
            </Reveal>
          </div>

          {picture && (
            <TiltIn rotate={2} className='mx-auto block w-full max-w-md'>
              <div className='border-gold overflow-hidden rounded-2xl border-4 bg-white shadow-2xl'>
                {event.flyer ? (
                  <Image
                    src={event.flyer}
                    alt={`${event.title} flyer`}
                    width={1080}
                    height={1350}
                    priority
                    sizes='(min-width: 1024px) 28rem, 90vw'
                    className='h-auto w-full'
                  />
                ) : (
                  // Calendar images are Google Drive thumbnails.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={picture} alt='' className='w-full' />
                )}
              </div>
            </TiltIn>
          )}
        </div>
      </section>

      {(paragraphs.length > 0 || featured?.details) && (
        <section className='section'>
          <div className='container-site grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16'>
            <Reveal className='rich-text text-lg'>
              <h2 className='section-title mb-6 text-stone-900'>
                About This Event
              </h2>
              {paragraphs.map(p => (
                <p key={p}>{p}</p>
              ))}
              {featured?.link && (
                <p>
                  <a href={featured.link.href} target='_blank' rel='noreferrer'>
                    {featured.link.label}
                  </a>{' '}
                  <ExternalLink className='inline size-4' />
                </p>
              )}
            </Reveal>
            <div className='space-y-6 lg:sticky lg:top-28 lg:self-start'>
              {featured?.details && (
                <Reveal x={40} y={0} className='card p-7'>
                  <h3 className='font-display text-xl font-bold'>
                    At a glance
                  </h3>
                  <dl className='mt-5 space-y-4'>
                    {featured.details.map(d => (
                      <div key={d.label}>
                        <dt className='text-xs font-semibold tracking-wide text-stone-500 uppercase'>
                          {d.label}
                        </dt>
                        <dd className='mt-1 text-stone-900'>{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}
              <Reveal
                x={40}
                y={0}
                delay={0.1}
                className='bg-brand-gradient rounded-2xl p-7 text-white'
              >
                <MonitorPlay className='text-gold size-8' />
                <h3 className='font-display mt-4 text-xl font-bold'>
                  Can’t make it in person?
                </h3>
                <p className='mt-2 text-white/80'>
                  Join our online church and worship with us from wherever you
                  are.
                </p>
                <a
                  href={site.liveStream}
                  target='_blank'
                  rel='noreferrer'
                  className='btn-gold mt-5'
                >
                  Watch Online
                </a>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {featured?.moreFlyers && (
        <section className='section bg-stone-50'>
          <div className='container-site'>
            <h2 className='section-title mb-12 text-center text-stone-900'>
              <WordReveal
                text='Ministering On The Night'
                highlight='The Night'
                highlightClassName='text-gradient'
              />
            </h2>
            <Stagger className='mx-auto grid max-w-4xl gap-8 sm:grid-cols-2'>
              {featured.moreFlyers.map(f => (
                <StaggerItem key={f.image} lift>
                  <figure className='overflow-hidden rounded-2xl bg-white shadow-xl'>
                    <Image
                      src={f.image}
                      alt={`${f.caption}, ${event.title}`}
                      width={1080}
                      height={1350}
                      sizes='(min-width: 640px) 28rem, 90vw'
                      className='h-auto w-full'
                    />
                    <figcaption className='font-display p-5 text-center text-xl font-semibold'>
                      {f.caption}
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className='section'>
          <div className='container-site'>
            <h2 className='section-title mb-12 text-stone-900'>
              More Upcoming Events
            </h2>
            <Stagger className='grid gap-6 md:grid-cols-3'>
              {others.map(e => (
                <StaggerItem key={e.slug} lift>
                  <Link
                    href={`/events/${e.slug}`}
                    className='card group flex h-full items-center gap-5 p-4'
                  >
                    <div className='bg-brand-gradient relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-lg'>
                      {e.flyer && (
                        <Image
                          src={e.flyer}
                          alt=''
                          fill
                          sizes='6rem'
                          className='object-cover transition duration-500 group-hover:scale-110'
                        />
                      )}
                    </div>
                    <div>
                      <p className='text-brand text-sm font-semibold'>
                        {formatDay.format(new Date(e.start))}
                      </p>
                      <h3 className='font-display mt-1 text-lg font-bold'>
                        {e.title}
                      </h3>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  )
}
