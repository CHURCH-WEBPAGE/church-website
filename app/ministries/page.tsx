import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import {
  HorizontalScroll,
  Reveal,
  Stagger,
  StaggerItem
} from '@/components/motion'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { VolunteerButton } from '@/components/volunteer-button'
import {
  departments,
  ministries,
  otherDepartments
} from '@/lib/content/ministries'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Ministries',
  description:
    'Children, teens, youth, women and men’s ministries, plus the departments where you can serve at Foursquare Gospel Church VGC.',
  path: '/ministries',
  image: '/images/share/ministries.jpg'
})

export default function MinistriesPage() {
  return (
    <>
      <PageHero
        badge='Ministries'
        title='Join a group to impact lives as Christ did on earth'
        highlight='as Christ did on earth'
        image='/images/backgrounds/ministries-hero.jpg'
      />

      <section className='section'>
        <div className='container-site space-y-20'>
          {ministries
            .filter(m => !m.unlisted)
            .map((m, i) => (
              <article
                key={m.slug}
                className='grid items-center gap-10 md:grid-cols-2'
              >
                <Reveal
                  x={i % 2 === 1 ? 80 : -80}
                  y={0}
                  scale={0.9}
                  className={cn(
                    'group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl',
                    i % 2 === 1 && 'md:order-last'
                  )}
                >
                  <Image
                    src={m.cardImage}
                    alt=''
                    fill
                    sizes='(min-width: 768px) 50vw, 100vw'
                    className='object-cover transition duration-700 group-hover:scale-110'
                  />
                  <span className='bg-gold absolute top-5 left-5 px-4 py-2 text-[11px] font-bold tracking-[0.2em] text-stone-900 uppercase'>
                    0{i + 1}
                  </span>
                </Reveal>
                <Reveal x={i % 2 === 1 ? -60 : 60} y={0} delay={0.15}>
                  <h2 className='section-title'>{m.title}</h2>
                  <p className='mt-4 leading-relaxed text-stone-600'>
                    {m.summary}
                  </p>
                  <Link
                    href={`/ministries/${m.slug}`}
                    className='btn-primary group mt-6'
                  >
                    Learn more
                    <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Reveal>
              </article>
            ))}
        </div>
      </section>

      <section className='section bg-stone-50'>
        <div className='container-site'>
          <SectionHeading
            eyebrow='Explore Other Ministries'
            title='Work for the Lord, be a special resource in many other ways'
          />
          <Stagger as='ul' className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {departments.map(d => (
              <StaggerItem as='li' key={d.slug} lift>
                <DepartmentCard
                  title={d.title}
                  summary={d.summary}
                  image={d.cardImage}
                  href={`/ministries/${d.slug}`}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Scrolling down slides this row of departments sideways. */}
      <section className='bg-brand-gradient text-white'>
        <HorizontalScroll
          header={
            <div className='container-site mb-10 flex flex-wrap items-end justify-between gap-6'>
              <div>
                <p className='eyebrow eyebrow-light'>
                  Serve in other capacities
                </p>
                <h2 className='section-title mt-5'>
                  Other <span className='text-gold'>Departments</span>
                </h2>
              </div>
              <VolunteerButton className='btn-gold'>
                Become a volunteer
              </VolunteerButton>
            </div>
          }
        >
          <ul className='flex gap-6 pr-[8vw] pl-[max(1.25rem,calc((100vw-80rem)/2+2rem))]'>
            {otherDepartments.map((d, i) => (
              <li
                key={d.title}
                className={cn(
                  'w-[78vw] shrink-0 sm:w-[24rem]',
                  i % 2 === 1 && 'sm:translate-y-10'
                )}
              >
                <DepartmentCard {...d} />
              </li>
            ))}
          </ul>
        </HorizontalScroll>
      </section>
    </>
  )
}

function DepartmentCard({
  title,
  summary,
  image,
  href
}: {
  title: string
  summary: string
  image: string
  href?: string
}) {
  return (
    <div className='group flex h-full flex-col overflow-hidden rounded-xl bg-white text-stone-900 shadow-sm ring-1 ring-stone-200 transition hover:shadow-xl'>
      <div className='relative aspect-video overflow-hidden'>
        <Image
          src={image}
          alt=''
          fill
          sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
          className='object-cover transition duration-700 group-hover:scale-110'
        />
      </div>
      <div className='flex flex-1 flex-col p-6'>
        <h3 className='font-semibold tracking-wide uppercase'>{title}</h3>
        <p className='mt-3 text-sm leading-relaxed text-stone-600'>{summary}</p>
        {href && (
          <div className='mt-auto pt-6'>
            <Link href={href} className='btn-primary w-full'>
              Learn more
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
