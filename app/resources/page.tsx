import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import {
  BookOpen,
  Download,
  Headphones,
  MonitorPlay,
  Mic,
  UserPlus
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SocialIcon } from '@/components/social-icon'
import { site } from '@/lib/site'
import { Stagger, StaggerItem } from '@/components/motion'

export const metadata: Metadata = pageMetadata({
  title: 'Resources',
  description:
    'Sermon outlines, prayer school recordings, podcasts and livestreams from Foursquare Gospel Church VGC.',
  path: '/resources',
  image: '/images/share/resources.jpg'
})

const resources = [
  {
    icon: <Download />,
    title: 'Sermon Outlines',
    text: 'Download outlines from our Sunday services and Bible studies.',
    href: site.sermonOutlines
  },
  {
    icon: <Mic />,
    title: 'Prayer School Recordings',
    text: 'Recordings from the Prayer Ministry’s capacity-building classes.',
    href: site.prayerSchoolRecordings
  },
  {
    icon: <SocialIcon type='youtube' />,
    title: 'YouTube Livestreams',
    text: 'Watch Sunday services, Bible study and prayer meetings live or on demand.',
    href: site.youtube
  },
  {
    icon: <Headphones />,
    title: 'Podcast',
    text: 'Listen to recent sermons on the go.',
    href: site.podcast
  },
  {
    icon: <MonitorPlay />,
    title: 'Online Church',
    text: 'Join our services online from anywhere in the world.',
    href: site.liveStream
  },
  {
    icon: <UserPlus />,
    title: 'Membership Form',
    text: 'Become a member of Foursquare Gospel Church, VGC.',
    href: site.membershipForm
  }
]

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        badge='Resources'
        title='Here to help you grow'
        highlight='grow'
        subtitle='Stay and renew your strength in the Lord with these regularly updated resources made for you.'
        image='/images/backgrounds/cta.png'
      />

      <section className='section'>
        <div className='container-site'>
          <Stagger as='ul' className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            {resources.map(r => (
              <StaggerItem as='li' lift key={r.title}>
                <a
                  href={r.href}
                  target='_blank'
                  rel='noreferrer'
                  className='hover:border-brand flex h-full flex-col rounded-xl border border-stone-200 p-7 transition hover:-translate-y-1 hover:shadow-lg'
                >
                  <span className='bg-brand/10 text-brand flex size-12 items-center justify-center rounded-full [&_svg]:size-6'>
                    {r.icon}
                  </span>
                  <h2 className='mt-5 text-lg font-semibold'>{r.title}</h2>
                  <p className='mt-2 leading-relaxed text-stone-600'>
                    {r.text}
                  </p>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
          <p className='mt-12 flex items-center justify-center gap-2 text-stone-600'>
            <BookOpen className='size-5' /> More resources are on the way.
          </p>
        </div>
      </section>
    </>
  )
}
