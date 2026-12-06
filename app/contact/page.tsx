import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { Mail, MapPin, Phone } from 'lucide-react'
import { StaticForm } from '@/components/forms'
import { PageHero } from '@/components/page-hero'
import { SocialIcon } from '@/components/social-icon'
import { site } from '@/lib/site'
import { Stagger, StaggerItem } from '@/components/motion'

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us',
  description:
    'Address, phone numbers, email and WhatsApp for Foursquare Gospel Church VGC, Lagos.',
  path: '/contact',
  image: '/images/share/contact.jpg'
})

export default function ContactPage() {
  const cards = [
    {
      icon: <MapPin />,
      color: 'bg-[#c8102e]',
      title: 'Address',
      body: (
        <>
          {site.address.line1}, {site.address.line2}, {site.address.line3}
        </>
      )
    },
    {
      icon: <Phone />,
      color: 'bg-gold-dark',
      title: 'Phone',
      body: (
        <>
          {site.phones.slice(0, 2).map(p => (
            <span key={p.tel} className='block'>
              <a href={`tel:${p.tel}`} className='text-brand hover:underline'>
                {p.display}
              </a>{' '}
              ({p.label})
            </span>
          ))}
        </>
      )
    },
    {
      icon: <Mail />,
      color: 'bg-brand',
      title: 'Email',
      body: (
        <a
          href={`mailto:${site.email}`}
          className='text-brand break-all hover:underline'
        >
          {site.email}
        </a>
      )
    },
    {
      icon: <SocialIcon type='whatsapp' />,
      color: 'bg-[#441475]',
      title: 'WhatsApp',
      body: (
        <a href={site.whatsapp.url} className='text-brand hover:underline'>
          {site.whatsapp.display}
        </a>
      )
    }
  ]

  return (
    <>
      <PageHero
        badge='Contact'
        title='Get in touch with us'
        highlight='with us'
        subtitle='We would love to connect with you'
        image='/images/hero/3.webp'
      />

      <section className='section bg-stone-50'>
        <div className='container-site'>
          <Stagger as='ul' className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {cards.map(c => (
              <StaggerItem
                as='li'
                lift
                key={c.title}
                className='rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-stone-200'
              >
                <span
                  className={`${c.color} mx-auto flex size-14 items-center justify-center rounded-full text-white [&_svg]:size-6`}
                >
                  {c.icon}
                </span>
                <h2 className='mt-4 font-semibold'>{c.title}</h2>
                <p className='mt-2 text-sm leading-relaxed text-stone-600'>
                  {c.body}
                </p>
              </StaggerItem>
            ))}
          </Stagger>

          <div className='mx-auto mt-14 max-w-2xl rounded-2xl bg-white p-6 shadow-lg ring-1 ring-stone-200 sm:p-10'>
            <h2 className='font-display mb-6 text-3xl font-bold'>Contact Us</h2>
            <StaticForm form='contact' />
          </div>
        </div>
      </section>
    </>
  )
}
