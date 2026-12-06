import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import Image from 'next/image'
import { ChevronDown, CreditCard } from 'lucide-react'
import { Reveal, Stagger, StaggerItem, WordReveal } from '@/components/motion'
import { SectionHeading } from '@/components/page-hero'
import { givingFaqs } from '@/lib/content/about'
import { site } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Giving',
  description:
    'Give to Foursquare Gospel Church VGC by bank transfer, in person, online, or from outside Nigeria.',
  path: '/give',
  image: '/images/share/give.jpg'
})

const local = [
  { bank: 'Wema Bank', account: '0122071922' },
  { bank: 'First Bank', account: '2012975305' },
  { bank: 'Union Bank', account: '0154154490' }
]

const foreign = [
  {
    bank: 'Wema Bank',
    accounts: [
      ['USD', '0620075299'],
      ['GBP', '0620075309'],
      ['EUR', '0620085571']
    ],
    swift: 'WEMANGLA'
  },
  {
    bank: 'First Bank',
    accounts: [
      ['USD', '2014419056'],
      ['GBP', '2014538276']
    ],
    swift: 'FBNINGLA'
  },
  { bank: 'Union Bank', accounts: [['', '0154154490']], swift: 'UBNINGLA' }
]

const accountName = 'Foursquare Gospel Church, VGC'

export default function GivePage() {
  return (
    <>
      <section className='bg-brand-gradient pt-40 pb-24'>
        <div className='container-site relative'>
          <div className='mb-14 max-w-3xl text-white'>
            <Reveal onLoad y={16} scale={0.85}>
              <p className='eyebrow eyebrow-light mb-6'>Giving</p>
            </Reveal>
            <h1 className='display text-5xl text-balance sm:text-6xl lg:text-7xl'>
              <WordReveal
                onLoad
                delay={0.15}
                text='Give Easily Using Any Of The Following Methods.'
                highlight='Following Methods.'
              />
            </h1>
            <Reveal onLoad delay={0.6}>
              <p className='mt-6 text-lg text-white/80'>
                Your contribution makes a difference. At Foursquare, we believe
                in giving cheerfully as God loves a cheerful giver.
              </p>
            </Reveal>
          </div>

          <Stagger className='grid gap-6 lg:grid-cols-3' stagger={0.18}>
            <GiveCard
              icon='/images/icons/bank.png'
              title='Give to Bank Account'
            >
              <p>
                Use your bank app or walk into any bank and make your
                contributions directly to the church.
              </p>
              <p className='mt-4'>
                <b>Account Name:</b> {accountName}
              </p>
              <dl className='mt-3 space-y-3'>
                {local.map((a, i) => (
                  <div key={a.bank}>
                    <dt className='font-semibold'>
                      Bank #{i + 1}: {a.bank}
                    </dt>
                    <dd className='font-mono'>Account No: {a.account}</dd>
                  </div>
                ))}
              </dl>
            </GiveCard>

            <div className='grid gap-6'>
              <GiveCard
                icon='/images/icons/give-money.png'
                title='Give in Person'
              >
                <p>Send your cheque or gift to the church address:</p>
                <address className='mt-3 not-italic'>
                  Foursquare Gospel Church, VGC Lagos
                  <br />
                  {site.address.line1},
                  <br />
                  {site.address.line2},
                  <br />
                  {site.address.line3}
                </address>
              </GiveCard>
              <GiveCard icon='/images/icons/laptop.png' title='Give Online'>
                <p>
                  Visit the paylink website to make a contribution with your
                  debit or credit card.
                </p>
                <a
                  href={site.payLink}
                  target='_blank'
                  rel='noreferrer'
                  className='btn-primary mt-4'
                >
                  <CreditCard className='size-4' /> Donate
                </a>
              </GiveCard>
            </div>

            <GiveCard
              icon='/images/icons/bank.png'
              title='Give from outside Nigeria'
            >
              <p>
                <b>Account Name:</b> {accountName}
              </p>
              <dl className='mt-3 space-y-4'>
                {foreign.map((a, i) => (
                  <div key={a.bank}>
                    <dt className='font-semibold'>
                      Bank #{i + 1}: {a.bank}
                    </dt>
                    <dd>
                      <ul className='font-mono'>
                        {a.accounts.map(([cur, no]) => (
                          <li key={no}>
                            {cur ? `${cur}: ` : 'Account No: '}
                            {no}
                          </li>
                        ))}
                      </ul>
                      <p>Swift Code: {a.swift}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </GiveCard>
          </Stagger>
        </div>
      </section>

      <section className='section'>
        <div className='container-site'>
          <SectionHeading title='Frequently Asked Questions' />
          <div className='mx-auto max-w-3xl space-y-4'>
            {givingFaqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.1}>
                <details
                  open={i === 0}
                  name='giving-faq'
                  className='group open:border-brand rounded-xl border border-stone-200 p-6 open:shadow-md'
                >
                  <summary className='flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden'>
                    {f.q}
                    <ChevronDown className='size-5 shrink-0 transition group-open:rotate-180' />
                  </summary>
                  <p className='mt-4 leading-relaxed text-stone-600'>{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function GiveCard({
  icon,
  title,
  children
}: {
  icon: string
  title: string
  children: React.ReactNode
}) {
  return (
    <StaggerItem lift className='card p-8 text-stone-700'>
      <Image src={icon} alt='' width={56} height={56} />
      <h2 className='font-display mt-5 text-2xl font-bold text-stone-900'>
        {title}
      </h2>
      <div className='mt-3 leading-relaxed'>{children}</div>
    </StaggerItem>
  )
}
