import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  Clock,
  Cross,
  Download,
  HandHeart,
  Headphones,
  MapPin,
  MonitorPlay,
  Mic,
  Play,
  PlayCircle,
  Quote,
  Users
} from 'lucide-react'
import { FormDialogButton } from '@/components/forms'
import {
  DrawRing,
  Float,
  Marquee,
  Reveal,
  Spin,
  Stagger,
  StaggerItem,
  TiltIn,
  WordReveal
} from '@/components/motion'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { SocialIcon } from '@/components/social-icon'
import { SwipeRow } from '@/components/swipe-row'
import { VolunteerButton } from '@/components/volunteer-button'
import { YouTubeEmbed } from '@/components/youtube-embed'
import { testimonies } from '@/lib/content/about'
import { ministries } from '@/lib/content/ministries'
import { pageMetadata } from '@/lib/metadata'
import { formatShortDay, formatTime, getEvents } from '@/lib/events'
import { getLatestSermons } from '@/lib/google'
import { weeklyCalendarLink } from '@/lib/schedule'
import { services, site, socials } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  description: site.description,
  path: '/',
  imageAlt: 'Worshippers rejoicing at Foursquare Gospel Church, VGC'
})

// Latest sermon and upcoming events come from Google; refresh hourly.
export const revalidate = 3600

/** The little solid arrow Elevation-style buttons end with. */
const Caret = () => (
  <svg viewBox='0 0 8 10' aria-hidden className='size-2.5 fill-current'>
    <path d='M0 0l8 5-8 5z' />
  </svg>
)

const resources = [
  {
    icon: <Download />,
    title: 'Sermon Outlines',
    text: 'Download outlines from our Sunday services and Bible studies.',
    href: site.sermonOutlines
  },
  {
    icon: <Mic />,
    title: 'Prayer School',
    text: 'Recordings from the Prayer Ministry’s capacity-building classes.',
    href: site.prayerSchoolRecordings
  },
  {
    icon: <Headphones />,
    title: 'Sermon Archive',
    text: 'Hours of life-changing messages, on demand anywhere.',
    href: site.youtube
  }
]

export default async function HomePage() {
  const [sermons, events] = await Promise.all([
    getLatestSermons(1),
    getEvents()
  ])
  const latestSermon = sermons?.[0]
  const upcoming = events.events.slice(0, 3)
  const churchLocation = `${site.shortName} Church, ${site.address.line2}, Lagos`
  const family = ministries.filter(m => !m.unlisted)
  const familyCards = [
    ...family.map(m => ({
      key: m.slug,
      title: m.title,
      text: m.summary,
      href: `/ministries/${m.slug}`,
      image: m.cardImage,
      action: 'Learn More'
    })),
    {
      key: 'more',
      title: 'More Ways To Serve',
      text: 'Prayer, missions, multimedia, mentorship, counselling and many more departments.',
      href: '/ministries',
      image: '/images/departments/music.jpg',
      action: 'All Ministries'
    }
  ]

  return (
    <>
      <PageHero
        size='full'
        image='/images/backgrounds/hero-worship.jpg'
        badge='Foursquare Gospel Church · VGC'
        title='Welcome Home!'
        highlight='Home!'
        note={{ label: 'Our heart', text: site.tagline }}
        aside={
          <div className='flex gap-8 sm:gap-10'>
            {services.map(s => {
              const [day, time] = s.schedule.split(' | ')
              return (
                <div key={s.name}>
                  <p className='text-xs font-semibold tracking-[0.3em] text-white/60 uppercase'>
                    {day}s
                  </p>
                  <p className='display mt-1 text-3xl'>{time}</p>
                </div>
              )
            })}
          </div>
        }
      >
        <a href='#visit' className='btn-gold'>
          Plan Your Visit
        </a>
        <a
          href={site.liveStream}
          target='_blank'
          rel='noreferrer'
          className='btn-outline-light'
        >
          <Play className='size-4 fill-current' /> Watch Online
        </a>
      </PageHero>

      {/* Who we are: the photo stays put while the pastor's letter scrolls by. */}
      <section className='section overflow-x-clip'>
        <div className='container-site grid gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20'>
          <div className='lg:sticky lg:top-28 lg:self-start'>
            <Reveal
              x={-60}
              y={0}
              scale={0.9}
              className='relative mx-auto w-full max-w-md'
            >
              <div className='relative aspect-square'>
                <DrawRing
                  className='absolute inset-0 size-full'
                  stroke='#1c589c'
                  width={14}
                  radius={47}
                  from={0.55}
                  length={0.9}
                />
                <DrawRing
                  className='absolute inset-0 size-full'
                  stroke='#f8b44d'
                  width={8}
                  radius={42}
                  from={0.25}
                  length={0.35}
                  delay={0.5}
                />
                <div className='absolute inset-[11%] overflow-hidden rounded-full bg-stone-100'>
                  <Image
                    src='/images/pastors/peter-ameadaji.webp'
                    alt='Rev. Peter Ameadaji, Senior Pastor'
                    fill
                    sizes='(min-width: 1024px) 28rem, 90vw'
                    className='object-cover object-top'
                  />
                </div>
                <Float
                  className='bg-gold absolute top-[8%] right-[6%] size-5 rounded-full'
                  y={18}
                />
                <Float
                  className='bg-brand absolute bottom-[10%] left-[4%] size-3 rounded-full'
                  duration={4}
                  delay={1}
                />
              </div>
            </Reveal>
          </div>

          <div className='leading-relaxed text-stone-700'>
            <Reveal y={16} scale={0.85}>
              <p className='eyebrow'>Who We Are</p>
            </Reveal>
            <h2 className='section-title mt-5 pb-4 text-stone-900'>
              <WordReveal
                text='Welcome To Foursquare Gospel Church, VGC'
                highlight='VGC'
                highlightClassName='text-gradient'
              />
            </h2>
            <Reveal className='space-y-4 text-lg'>
              <p>
                We are a community church committed to sharing God’s undiluted
                word in fulfilment of the Great Commission mandate in Matthew
                28:19, with services and programmes focused on{' '}
                <strong className='text-brand font-semibold'>
                  the spiritual growth of every member and worshipper.
                </strong>
              </p>
            </Reveal>
            <Stagger className='mt-8 space-y-4' stagger={0.15}>
              <StaggerItem>
                <p className='font-display text-xl font-semibold text-stone-900'>
                  Dear friend,
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  Thank you for visiting our website and welcome to the
                  Foursquare Gospel Church, VGC.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  Whether you are seeking spiritual fulfilment, new to the faith
                  or a seasoned believer, there is a place for you here in
                  Foursquare VGC. We also intentionally cater to the needs of
                  children, teenagers, and youths, as we have robust programming
                  and structures for these different groups.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  Please, explore our website, other online channels, and social
                  media handles and platforms, as you’ll find much in there to
                  engage you and help you to grow in your walk with Christ.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>
                  I also invite you to join us, in person or virtually, for our
                  Sunday services and weekly programmes. We look forward to
                  fellowshipping with you in person or virtually.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p>God bless you!</p>
                <p className='font-display mt-4 text-lg font-bold text-stone-900'>
                  Rev. Peter Ameadaji
                  <span className='block text-sm font-medium text-stone-500'>
                    Senior Pastor
                  </span>
                </p>
              </StaggerItem>
              <StaggerItem>
                <Link href='/about' className='btn-outline-dark mt-4'>
                  Learn More <Caret />
                </Link>
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </section>

      {/* First-time visitors */}
      <section
        id='visit'
        className='section relative scroll-mt-20 overflow-hidden'
      >
        <Spin className='pointer-events-none absolute top-10 -right-48 -z-0 w-[38rem] opacity-[0.07] max-lg:hidden'>
          <Image
            src='/images/favicon.png'
            alt=''
            width={608}
            height={608}
            className='w-full'
          />
        </Spin>
        <div className='container-site relative'>
          <SectionHeading
            eyebrow='Are you a first-time visitor?'
            title='Find The Right Experience For You!'
            description='No matter where you are, online or in person, become a part of all God is doing.'
          />
          <Stagger className='grid gap-6 lg:grid-cols-[2fr_1fr_1fr]'>
            <StaggerItem
              lift
              className='grid overflow-hidden rounded-xl bg-[#eef3fa] sm:grid-cols-2'
            >
              <div className='flex flex-col p-7'>
                <h3 className='font-display text-2xl font-semibold text-stone-900'>
                  Visit in Person
                </h3>
                <p className='mt-3 leading-relaxed text-stone-700'>
                  Worship with us at {site.address.line1}, {site.address.line2}.
                </p>
                <ul className='mt-4 space-y-1 text-sm text-stone-600'>
                  {services.map(s => (
                    <li key={s.name}>
                      <span className='font-medium text-stone-800'>
                        {s.name}:
                      </span>{' '}
                      {s.schedule.replace(' | ', ', ')}
                    </li>
                  ))}
                </ul>
                <a
                  href={site.mapsUrl}
                  target='_blank'
                  rel='noreferrer'
                  className='link-underline mt-auto self-start pt-8 text-stone-900'
                >
                  Get Directions <Caret />
                </a>
              </div>
              <div className='relative min-h-56'>
                <Image
                  src='/images/services/worship.jpg'
                  alt='Sunday worship at Foursquare VGC'
                  fill
                  sizes='(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'
                  className='object-cover'
                />
              </div>
            </StaggerItem>

            <StaggerItem
              lift
              className='flex flex-col rounded-xl bg-gradient-to-br from-[#0b2546] to-[#1c589c] p-7 text-white'
            >
              <h3 className='font-display text-2xl font-semibold'>
                Watch Online
              </h3>
              <p className='mt-4 leading-relaxed text-white/85'>
                Our online community who stream church from wherever they are,
                live every Sunday at 9:20am.
              </p>
              <a
                href={site.liveStream}
                target='_blank'
                rel='noreferrer'
                className='link-underline mt-auto self-start pt-10'
              >
                Watch Now <PlayCircle className='size-5' />
              </a>
            </StaggerItem>

            <StaggerItem
              lift
              className='from-brand to-gold flex flex-col rounded-xl bg-gradient-to-br p-7 text-white'
            >
              <h3 className='font-display text-2xl font-semibold'>
                Become a Member
              </h3>
              <p className='mt-4 leading-relaxed text-white/90'>
                We want to show you how you can become a vital part of the
                vision.
              </p>
              <FormDialogButton
                form='newMember'
                className='link-underline mt-auto self-start pt-10'
              >
                Join The Family <Caret />
              </FormDialogButton>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* Quick ways to connect, gliding across the page */}
      <section aria-label='Ways to connect' className='bg-gold py-5'>
        <Marquee speed={2.5}>
          {[
            {
              icon: <HandHeart />,
              title: 'Need prayer?',
              action: (
                <FormDialogButton form='prayerRequest' className={pillLink}>
                  Request prayer <ArrowRight className='size-4' />
                </FormDialogButton>
              )
            },
            {
              icon: <Cross />,
              title: 'New convert?',
              action: (
                <FormDialogButton form='newConvert' className={pillLink}>
                  Let us know <ArrowRight className='size-4' />
                </FormDialogButton>
              )
            },
            {
              icon: <Users />,
              title: 'Want to serve?',
              action: (
                <VolunteerButton className={pillLink}>
                  Join a team <ArrowRight className='size-4' />
                </VolunteerButton>
              )
            },
            {
              icon: <MonitorPlay />,
              title: 'Can’t make it in?',
              action: (
                <a
                  href={site.liveStream}
                  target='_blank'
                  rel='noreferrer'
                  className={pillLink}
                >
                  Join online <ArrowRight className='size-4' />
                </a>
              )
            },
            {
              icon: <Quote />,
              title: 'God did it?',
              action: (
                <FormDialogButton form='testimony' className={pillLink}>
                  Share it <ArrowRight className='size-4' />
                </FormDialogButton>
              )
            }
          ].map(item => (
            <div
              key={item.title}
              className='mr-4 flex shrink-0 items-center gap-4 bg-white/85 py-2 pr-2 pl-5 shadow-sm'
            >
              <span className='text-brand [&_svg]:size-5'>{item.icon}</span>
              <span className='font-display font-semibold whitespace-nowrap text-stone-900'>
                {item.title}
              </span>
              {item.action}
            </div>
          ))}
        </Marquee>
      </section>

      {/* Latest sermon */}
      <section className='grid bg-black lg:grid-cols-[2fr_3fr]'>
        <div className='bg-brand flex flex-col justify-center overflow-hidden px-8 py-20 text-white sm:px-14'>
          <Reveal y={16} scale={0.85}>
            <p className='eyebrow eyebrow-light'>Missed Service?</p>
          </Reveal>
          <h2 className='display mt-7 text-6xl sm:text-7xl'>
            <WordReveal text='Catch Up On Our Powerful' />
            <TiltIn className='bg-gold text-brand-dark mt-5 inline-block px-6 py-2 font-semibold'>
              Sermons
            </TiltIn>
          </h2>
          <Reveal delay={0.3} className='mt-12 flex flex-wrap gap-3'>
            <Link href='/sermons' className='btn-gold group'>
              All Sermons
              <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
            </Link>
            <a
              href={site.sermonOutlines}
              target='_blank'
              rel='noreferrer'
              className='btn-outline-light'
            >
              <Download className='size-4' /> Outlines
            </a>
          </Reveal>
        </div>
        <Reveal
          scale={0.92}
          y={0}
          className='flex flex-col justify-center p-4 sm:p-10'
        >
          {latestSermon ? (
            <>
              <YouTubeEmbed
                id={latestSermon.id}
                title={latestSermon.title}
                className='rounded-xl shadow-2xl'
              />
              <p className='mt-4 text-sm text-white/70'>
                Latest: {latestSermon.title}
              </p>
            </>
          ) : (
            <a
              href={site.youtube}
              target='_blank'
              rel='noreferrer'
              className='relative block aspect-video w-full overflow-hidden rounded-xl'
            >
              <Image
                src='/images/backgrounds/sermons-hero.webp'
                alt='Watch our sermons on YouTube'
                fill
                sizes='60vw'
                className='object-cover'
              />
            </a>
          )}
        </Reveal>
      </section>

      {/* Events, or the weekly rhythm when no special events are scheduled */}
      <section id='events' className='section'>
        <div className='container-site'>
          <SectionHeading
            title={
              upcoming.length ? 'Upcoming Events At VGC' : 'Join Us This Week'
            }
            highlight={upcoming.length ? 'VGC' : 'This Week'}
            description={
              upcoming.length
                ? 'Gatherings, conferences and special services coming up soon.'
                : 'No special events right now... Here is when we gather every week, in person and online.'
            }
          />
          <Stagger className='mx-auto grid max-w-6xl gap-7 md:grid-cols-3 [&>*]:min-w-0'>
            {upcoming.length > 0
              ? upcoming.map(e => (
                  <StaggerItem key={e.slug} lift>
                    <EventCard
                      image={e.flyer ?? e.image}
                      portrait={Boolean(e.flyer)}
                      title={e.title}
                      status='Upcoming'
                      text={e.summary}
                      day={formatShortDay.format(new Date(e.start))}
                      time={
                        e.allDay
                          ? 'All day'
                          : formatTime.format(new Date(e.start))
                      }
                      location={e.location ?? site.address.line2}
                      href={`/events/${e.slug}`}
                      action='Read More'
                    />
                  </StaggerItem>
                ))
              : services.map(s => {
                  const [day, time] = s.schedule.split(' | ')
                  return (
                    <StaggerItem key={s.name} lift>
                      <EventCard
                        image={s.image}
                        title={s.name}
                        status='Every week'
                        text={s.details}
                        day={`Every ${day}`}
                        time={time}
                        location={site.address.line2}
                        href={weeklyCalendarLink({
                          ...s,
                          location: churchLocation
                        })}
                        action={
                          <>
                            <CalendarPlus className='size-3.5' /> Add
                          </>
                        }
                        external
                      />
                    </StaggerItem>
                  )
                })}
          </Stagger>
          <Reveal className='mt-14 text-center'>
            <Link href='/events' className='btn-primary'>
              View all Events
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimony */}
      <section className='section pt-0'>
        <div className='container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20'>
          <Reveal x={-80} y={0} className='relative'>
            <div className='border-gold overflow-hidden rounded-2xl border-4 shadow-2xl'>
              <YouTubeEmbed
                id='i5PPq9m0-rY'
                title='Foursquare VGC: a success story'
                className='rounded-none'
              />
            </div>
            <Float
              className='bg-brand absolute -top-5 -left-5 -z-10 size-24 rounded-2xl max-sm:hidden'
              y={10}
            />
          </Reveal>
          <div>
            <Reveal y={16} scale={0.85}>
              <p className='eyebrow'>Testimony</p>
            </Reveal>
            <h2 className='section-title mt-5 text-stone-900'>
              <WordReveal
                text='Your Story Of His Faithfulness'
                highlight='Faithfulness'
                highlightClassName='text-gradient'
              />
            </h2>
            <Reveal delay={0.2}>
              <p className='mt-6 text-lg leading-relaxed text-stone-700'>
                Tell us how God has moved in your life: a healing, a
                breakthrough, a quiet answer to prayer. Whether you worship with
                us in person or online, we want to hear it.
              </p>
              <FormDialogButton form='testimony' className='btn-gold mt-9'>
                Share your Testimony <Caret />
              </FormDialogButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonies from the congregation, drifting across in two lanes */}
      <section
        aria-label='Testimonies'
        className='overflow-hidden bg-stone-50 py-16'
      >
        <div className='space-y-6'>
          {[testimonies.slice(0, 4), testimonies.slice(4)].map((lane, i) => (
            <Marquee key={i} speed={1.6} reverse={i === 1}>
              {lane.map(t => (
                <figure
                  key={t}
                  className='mr-6 flex w-[19rem] shrink-0 flex-col rounded-2xl bg-white p-6 shadow-[0_10px_30px_-15px_rgba(11,37,70,0.3)] ring-1 ring-stone-200/70 sm:w-[26rem]'
                >
                  <Quote className='text-gold size-7 fill-current' />
                  <blockquote className='mt-3 line-clamp-5 leading-relaxed text-stone-700'>
                    {t}
                  </blockquote>
                  <figcaption className='text-brand mt-auto pt-4 text-sm font-semibold'>
                    Testimony · Foursquare VGC
                  </figcaption>
                </figure>
              ))}
            </Marquee>
          ))}
        </div>
      </section>

      {/* A place for you and your family */}
      <section className='section bg-brand-gradient relative overflow-hidden text-white'>
        <Float
          className='bg-gold/20 absolute -top-16 -left-16 size-64 rounded-full blur-2xl'
          y={30}
          duration={8}
        />
        <Float
          className='bg-brand/40 absolute -right-20 bottom-10 size-80 rounded-full blur-3xl'
          y={40}
          duration={10}
        />
        <div className='container-site relative'>
          <SectionHeading
            light
            title='Foursquare VGC Is A Place For You And Your Family'
            description='Come experience an opportunity to connect with peers and cultivate wholesome and empowering relationships in a family of love.'
          />
          {/* Phones: swipe through photo cards. */}
          <SwipeRow light className='md:hidden'>
            {familyCards.map(item => (
              <Link
                key={item.key}
                href={item.href}
                className='group bg-ink relative flex aspect-[4/5] w-[82%] shrink-0 snap-start flex-col justify-end overflow-hidden p-6'
              >
                <Image
                  src={item.image}
                  alt=''
                  fill
                  sizes='82vw'
                  className='object-cover transition duration-700 group-active:scale-105'
                />
                <div className='from-ink via-ink/60 absolute inset-0 bg-gradient-to-t to-transparent' />
                <div className='relative'>
                  <h3 className='display text-4xl'>{item.title}</h3>
                  <p className='mt-3 line-clamp-3 text-sm leading-relaxed text-white/80'>
                    {item.text}
                  </p>
                  <span className='mt-5 inline-flex items-center gap-3 border border-white px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase'>
                    {item.action} <Caret />
                  </span>
                </div>
              </Link>
            ))}
          </SwipeRow>

          <div className='mx-auto hidden max-w-5xl space-y-10 md:block'>
            {pairs(familyCards).map((pair, row) => (
              <div
                key={row}
                className={cn(
                  'grid items-center gap-10 md:gap-8',
                  row % 2 === 0
                    ? 'md:grid-cols-[1.4fr_1fr]'
                    : 'md:grid-cols-[1fr_1.4fr]'
                )}
              >
                {pair.map((item, col) => {
                  const circle = (row + col) % 2 === 1
                  return circle ? (
                    <Reveal
                      key={item.key}
                      scale={0.6}
                      y={0}
                      duration={1}
                      className='mx-auto w-full max-w-[22rem]'
                    >
                      <Float y={12} duration={6} delay={row * 0.7}>
                        <Link
                          href={item.href}
                          className='bg-gold group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-full p-10 text-center text-stone-900 transition-transform duration-500 hover:scale-105'
                        >
                          <h3 className='font-display text-2xl font-semibold'>
                            {item.title}
                          </h3>
                          <p className='mt-3 line-clamp-4 text-sm leading-relaxed text-stone-800'>
                            {item.text}
                          </p>
                          <span className='mt-5 inline-flex items-center gap-3 border border-stone-900 px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition group-hover:bg-stone-900 group-hover:text-white'>
                            {item.action} <Caret />
                          </span>
                          <Image
                            src='/images/favicon.png'
                            alt=''
                            width={136}
                            height={136}
                            className='absolute -right-4 -bottom-4 w-24 rotate-12 opacity-25'
                          />
                        </Link>
                      </Float>
                    </Reveal>
                  ) : (
                    <Reveal
                      key={item.key}
                      x={col === 0 ? -80 : 80}
                      y={0}
                      className='h-full'
                    >
                      <Link
                        href={item.href}
                        className='group relative flex h-full min-h-72 flex-col overflow-hidden rounded-2xl bg-white/10 p-8 ring-1 ring-white/25 backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:bg-white/15'
                      >
                        <h3 className='font-display text-2xl font-semibold'>
                          {item.title}
                        </h3>
                        <p className='mt-4 line-clamp-4 leading-relaxed text-white/85'>
                          {item.text}
                        </p>
                        <span className='mt-auto inline-flex items-center gap-3 self-start border border-white px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase transition group-hover:bg-white group-hover:text-stone-900'>
                          {item.action} <Caret />
                        </span>
                        <Image
                          src='/images/favicon.png'
                          alt=''
                          width={136}
                          height={136}
                          className='absolute -right-6 -bottom-6 w-28 -rotate-12 opacity-30 transition duration-700 group-hover:rotate-0'
                        />
                      </Link>
                    </Reveal>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Listen on the go */}
      <section className='section'>
        <div className='container-site'>
          <SectionHeading
            title='Sermons For The Road'
            description='Keep your heart centred, spiritually aligned and connected, wherever the week takes you.'
          />
          <div className='mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2'>
            <Reveal x={-60} y={0} className='relative'>
              <div className='relative aspect-square overflow-hidden rounded-xl shadow-2xl'>
                <Image
                  src='/images/backgrounds/sermons-cta.webp'
                  alt=''
                  fill
                  sizes='(min-width: 768px) 32rem, 100vw'
                  className='object-cover transition duration-700 hover:scale-105'
                />
              </div>
            </Reveal>
            <Reveal x={60} y={0}>
              <h3 className='display text-gradient inline-block text-5xl sm:text-6xl'>
                Our Podcast
              </h3>
              <p className='mt-4 text-lg leading-relaxed text-stone-700'>
                Listen to our latest sermons and teachings; soak in God’s
                presence, and be blessed.
              </p>
              <Stagger className='mt-6 flex flex-wrap gap-3' stagger={0.08}>
                {socials
                  .filter(s =>
                    ['podcast', 'youtube', 'facebook', 'instagram'].includes(
                      s.type
                    )
                  )
                  .map(s => (
                    <StaggerItem key={s.type}>
                      <a
                        href={s.url}
                        target='_blank'
                        rel='noreferrer'
                        aria-label={s.label}
                        className='text-brand hover:bg-brand flex size-12 items-center justify-center ring-1 ring-stone-200 transition hover:-translate-y-1 hover:text-white'
                      >
                        <SocialIcon type={s.type} className='size-5' />
                      </a>
                    </StaggerItem>
                  ))}
              </Stagger>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className='section pt-0'>
        <div className='container-site'>
          <SectionHeading
            eyebrow='Resources'
            title='Here To Help You Grow'
            description='Access helpful resources in every phase of life.'
          />
          <Stagger className='mx-auto grid max-w-6xl gap-6 md:grid-cols-3'>
            {resources.map(r => (
              <StaggerItem key={r.title} lift>
                <div className='flex h-full flex-col rounded-xl bg-white p-6 ring-1 ring-stone-200 transition hover:shadow-xl'>
                  <span className='bg-gold flex size-16 items-center justify-center rounded-lg text-stone-900 [&_svg]:size-8'>
                    {r.icon}
                  </span>
                  <h3 className='font-display mt-6 text-2xl font-semibold'>
                    {r.title}
                  </h3>
                  <p className='mt-2 leading-relaxed text-stone-600'>
                    {r.text}
                  </p>
                  <a
                    href={r.href}
                    target='_blank'
                    rel='noreferrer'
                    className='btn-outline-dark btn-sm group mt-8 self-start'
                  >
                    Learn More
                    <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
                  </a>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}

const pillLink =
  'inline-flex items-center gap-2 bg-brand px-4 py-2.5 text-[11px] font-bold tracking-[0.2em] whitespace-nowrap text-white uppercase transition hover:bg-brand-dark'

/** Groups a list into twos for the alternating card/circle rows. */
function pairs<T>(items: T[]) {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2))
  return rows
}

function EventCard({
  image,
  portrait = false,
  title,
  status,
  text,
  day,
  time,
  location,
  href,
  action,
  external = false
}: {
  image?: string
  /** Show a whole portrait flyer instead of a landscape crop. */
  portrait?: boolean
  title: string
  status: string
  text: string
  day: string
  time: string
  location: string
  href: string
  action: React.ReactNode
  external?: boolean
}) {
  return (
    <article className='flex h-full min-w-0 flex-col rounded-xl bg-white p-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)]'>
      <div
        className={cn(
          'relative overflow-hidden rounded-lg bg-stone-200',
          portrait ? 'aspect-[4/5]' : 'aspect-[2/1]'
        )}
      >
        {image ? (
          // Event images may be Google Drive thumbnails, so a plain img is simplest.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=''
            loading='lazy'
            className='size-full object-cover transition duration-700 hover:scale-110'
          />
        ) : (
          <div className='bg-brand-gradient size-full' />
        )}
      </div>
      <div className='flex flex-1 flex-col p-3'>
        <div className='flex items-start justify-between gap-3'>
          <h3 className='font-display text-xl font-semibold'>{title}</h3>
          <span className='shrink-0 bg-stone-100 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-stone-700 uppercase ring-1 ring-stone-200'>
            {status}
          </span>
        </div>
        <p className='mt-2 line-clamp-3 text-sm leading-relaxed text-stone-600'>
          {text}
        </p>
        <div className='mt-auto space-y-3 pt-5 text-sm text-stone-700'>
          <p className='flex flex-wrap items-center gap-x-4 gap-y-1'>
            <span className='flex items-center gap-2'>
              <CalendarDays className='size-4' /> {day}
            </span>
            <span className='flex items-center gap-2'>
              <Clock className='size-4' /> {time}
            </span>
          </p>
          <div className='flex items-center justify-between gap-3'>
            <span className='flex min-w-0 items-center gap-2'>
              <MapPin className='size-4 shrink-0' />
              <span className='truncate'>{location}</span>
            </span>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className='bg-brand/10 text-brand hover:bg-brand inline-flex shrink-0 items-center gap-1.5 px-3 py-2 text-[10px] font-bold tracking-[0.18em] uppercase transition hover:text-white'
            >
              {action}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
