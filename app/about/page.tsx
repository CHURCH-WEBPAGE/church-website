import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import { PageHero, SectionHeading } from '@/components/page-hero'
import { YouTubeEmbed } from '@/components/youtube-embed'
import { pastors, symbols, tenets } from '@/lib/content/about'
import { site } from '@/lib/site'
import { Reveal, Stagger, StaggerItem } from '@/components/motion'

export const metadata: Metadata = pageMetadata({
  title: 'About Us',
  description:
    'Who we are: what “Foursquare” means, our story, our 22 tenets of faith, and our church leadership.',
  path: '/about',
  image: '/images/share/about.jpg'
})

const bible = (ref: string) =>
  `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=KJV`

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge='About us'
        title='Who we are'
        highlight='we are'
        subtitle='We believe in Jesus Christ, the Son of God and the Trinity. At Foursquare Gospel, we are ready to follow Christ.'
        image='/images/hero/8.webp'
      />

      {/* The name */}
      <section className='section'>
        <div className='container-site grid items-center gap-12 lg:grid-cols-2'>
          <div className='space-y-4 leading-relaxed text-stone-700'>
            <h2 className='section-title text-stone-900'>
              The name: What does “Foursquare” mean?
            </h2>
            <p>
              “Foursquare” is a biblical term used for the tabernacle in the
              Book of Exodus, of the Temple of the Lord in{' '}
              <a
                href={bible('Ezekiel 40:47')}
                target='_blank'
                rel='noreferrer'
                className='text-brand font-medium underline'
              >
                Ezekiel 40:47
              </a>
              , and of Heaven, as described in the book of the Revelation.
            </p>
            <p>
              The term “Foursquare Gospel” was given in the inspiration of
              revival to our founder, <b>Aimee Semple McPherson</b>, during an
              evangelistic campaign in Oakland, California, in 1922.
            </p>
            <p>
              It represents that which is equally balanced on all sides,
              established, and enduring. Such confidence in the power of the
              Gospel is also expressed by the verse,{' '}
              <a
                href={bible('Hebrews 13:8')}
                target='_blank'
                rel='noreferrer'
                className='text-brand font-medium underline'
              >
                Hebrews 13:8
              </a>
              , displayed in Foursquare churches proclaiming, “Jesus Christ the
              Same, Yesterday and Today and Forever.”
            </p>
            <a
              href={site.membershipForm}
              target='_blank'
              rel='noreferrer'
              className='btn-primary mt-2'
            >
              Become a member
            </a>
          </div>
          <Stagger as='ul' className='grid grid-cols-2 gap-4'>
            {symbols.map(s => (
              <StaggerItem
                as='li'
                lift
                key={s.title}
                className={`${s.color} flex flex-col items-start gap-4 rounded-xl p-6 text-white shadow-lg`}
              >
                <Image src={s.image} alt='' width={56} height={56} />
                <div>
                  <p className='font-display text-lg font-bold'>{s.title}</p>
                  <p className='text-sm text-white/90'>{s.subheading}</p>
                  <p className='mt-2 text-sm text-white/75'>
                    ({s.scriptureRef})
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Our story */}
      <section className='section bg-stone-50'>
        <div className='container-site'>
          <SectionHeading
            eyebrow='Get to know us'
            title='Foursquare VGC Success Story'
            description='The good Lord laid it upon the heart of a few brethren in the Headquarter Church, Yaba, to start thinking, meeting and praying on the vision to have a place to worship in VGC.'
          />
          <div className='mx-auto max-w-3xl'>
            <YouTubeEmbed
              id='i5PPq9m0-rY'
              title='Foursquare VGC Success Story'
            />
          </div>
        </div>
      </section>

      {/* Tenets: the heading stays pinned while the list scrolls past. */}
      <section className='section bg-brand-gradient'>
        <div className='container-site grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16'>
          <div className='lg:sticky lg:top-28 lg:self-start'>
            <SectionHeading
              light
              align='left'
              className='mb-0 md:mb-0'
              eyebrow='Our 22 Tenets'
              title='What We Believe'
              highlight='Believe'
              description='The foundational truths of the Foursquare Gospel, which shape everything we teach and do.'
            />
            <Reveal delay={0.3} className='mt-10 hidden lg:block'>
              <Image
                src='/images/favicon.png'
                alt=''
                width={136}
                height={136}
                className='w-28 opacity-90'
              />
            </Reveal>
          </div>
          <ol className='space-y-5'>
            {tenets.map((t, i) => (
              <Reveal
                as='li'
                key={t.title}
                x={60}
                y={0}
                className='flex gap-5 rounded-xl bg-white p-6 shadow-lg'
              >
                <p className='text-gold-dark font-display w-12 shrink-0 text-3xl font-bold'>
                  {String(i + 1).padStart(2, '0')}
                </p>
                <div>
                  <h3 className='font-semibold text-stone-900'>{t.title}</h3>
                  <p className='mt-2 text-sm leading-relaxed text-stone-600'>
                    {t.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership */}
      <section className='section'>
        <div className='container-site'>
          <SectionHeading
            eyebrow='Meet our leaders'
            title='Church Leadership'
          />
          <Stagger as='ul' className='grid grid-cols-2 gap-6 lg:grid-cols-4'>
            {pastors.map(p => (
              <StaggerItem as='li' lift key={p.name} className='text-center'>
                <div className='relative aspect-[3/4] overflow-hidden rounded-xl bg-stone-100 shadow-md'>
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes='(min-width: 1024px) 25vw, 50vw'
                    className='object-cover object-top'
                  />
                </div>
                <h3 className='mt-4 font-semibold'>{p.name}</h3>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
