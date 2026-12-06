import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { FormDialogButton } from '@/components/forms'
import { Reveal, WordReveal } from '@/components/motion'
import { SocialIcon } from '@/components/social-icon'
import { services, site, socials } from '@/lib/site'

const quickLinks = [
  { href: '/about', label: 'About us' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/give', label: 'Give' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact us' }
]

export function SiteFooter() {
  return (
    <footer className='bg-brand-gradient relative overflow-hidden text-white'>
      {/* Call to action */}
      <div className='container-site pt-20'>
        <Reveal className='grid overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/15 lg:grid-cols-[3fr_2fr]'>
          <div className='p-8 sm:p-12'>
            <h2 className='display text-5xl sm:text-6xl'>
              <WordReveal
                text='Ready To Find Your Family?'
                highlight='Family?'
              />
            </h2>
            <p className='mt-5 max-w-xl text-lg leading-relaxed text-white/80'>
              We’d love to welcome you to Foursquare VGC: a community where you
              can grow in your faith, discover God’s plan for your life and
              serve Him with others.
            </p>
            <div className='mt-9 flex flex-wrap gap-3'>
              <FormDialogButton form='newMember' className='btn-gold group'>
                Join Our Family
                <ArrowRight className='size-4 transition-transform group-hover:translate-x-1' />
              </FormDialogButton>
              <Link href='/contact' className='btn-outline-light'>
                Plan A Visit
              </Link>
            </div>
          </div>
          <div className='relative min-h-64'>
            <Image
              src='/images/services/worship.jpg'
              alt=''
              fill
              sizes='(min-width: 1024px) 40vw, 100vw'
              className='object-cover'
            />
            <div className='absolute inset-0 bg-gradient-to-r from-[#133f72] via-transparent to-transparent max-lg:hidden' />
          </div>
        </Reveal>
      </div>

      <div className='container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12'>
        <div className='lg:col-span-4'>
          <Image
            src='/images/logo-light.png'
            alt={site.name}
            width={753}
            height={220}
            className='h-14 w-auto'
          />
          <p className='mt-6 max-w-sm leading-relaxed text-white/75'>
            {site.tagline}
          </p>
          <Link href='/contact' className='btn-outline-light btn-sm mt-6'>
            Contact Us
          </Link>
          <ul className='mt-6 flex flex-wrap gap-2.5'>
            {socials.map(s => (
              <li key={s.type}>
                <a
                  href={s.url}
                  target='_blank'
                  rel='noreferrer'
                  aria-label={s.label}
                  className='hover:bg-gold flex size-10 items-center justify-center bg-white/10 transition hover:-translate-y-1 hover:text-black'
                >
                  <SocialIcon type={s.type} className='size-4' />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <FooterColumn title='Quick Links' className='lg:col-span-2'>
          <ul className='space-y-3'>
            {quickLinks.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className='text-white/75 hover:text-white'
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title='Service Times' className='lg:col-span-2'>
          <ul className='space-y-3 text-white/75'>
            {services.map(s => (
              <li key={s.name}>
                <span className='block font-medium text-white'>{s.name}</span>
                {s.schedule.replace(' | ', ', ')}
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn title='Get in Touch' className='lg:col-span-4'>
          <ul className='space-y-4 text-white/75'>
            <li className='flex gap-3'>
              <MapPin className='text-gold mt-0.5 size-5 shrink-0' />
              <a
                href={site.mapsUrl}
                target='_blank'
                rel='noreferrer'
                className='hover:text-white'
              >
                {site.address.line1}, {site.address.line2}, {site.address.line3}
              </a>
            </li>
            {site.phones.map(p => (
              <li key={p.tel} className='flex gap-3'>
                <Phone className='text-gold mt-0.5 size-5 shrink-0' />
                <span>
                  <a href={`tel:${p.tel}`} className='hover:text-white'>
                    {p.display}
                  </a>{' '}
                  ({p.label})
                </span>
              </li>
            ))}
            <li className='flex gap-3'>
              <Mail className='text-gold mt-0.5 size-5 shrink-0' />
              <a
                href={`mailto:${site.email}`}
                className='break-all hover:text-white'
              >
                {site.email}
              </a>
            </li>
          </ul>
        </FooterColumn>
      </div>

      <div className='border-t border-white/15'>
        <p className='container-site py-6 text-sm text-white/60'>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  className,
  children
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <h2 className='font-display mb-5 text-lg font-bold'>{title}</h2>
      {children}
    </div>
  )
}
