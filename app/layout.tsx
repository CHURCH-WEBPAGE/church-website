import type { Metadata } from 'next'
import { Anton, Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { EventBanner, type BannerEvent } from '@/components/event-banner'
import { MotionProvider, ScrollProgress } from '@/components/motion'
import { ScrollToTop } from '@/components/scroll-to-top'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { formatShortDay, formatTime, getEvents } from '@/lib/events'
import { pageMetadata, siteUrl } from '@/lib/metadata'
import { site } from '@/lib/site'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const anton = Anton({
  variable: '--font-anton',
  weight: '400',
  subsets: ['latin']
})
const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin']
})

// Default link preview for any page that doesn't set its own.
const share = pageMetadata({ description: site.description, path: '/' })

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: 'The Foursquare Gospel Church VGC',
    template: `%s | ${site.shortName}`
  },
  description: site.description,
  icons: { icon: '/images/favicon.png', apple: '/images/favicon.png' },
  openGraph: share.openGraph,
  twitter: share.twitter
}

export default async function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  const { events } = await getEvents()
  const bannerEvents: BannerEvent[] = events.slice(0, 5).map(e => ({
    slug: e.slug,
    title: e.title,
    when: `${formatShortDay.format(new Date(e.start))}${e.allDay ? '' : ` · ${formatTime.format(new Date(e.start))}`}`,
    end: e.end,
    picture: e.flyer ?? e.image,
    portrait: Boolean(e.flyer)
  }))

  return (
    <html
      lang='en'
      className={`${inter.variable} ${jakarta.variable} ${anton.variable}`}
    >
      <body className='font-sans antialiased'>
        <a
          href='#main'
          className='sr-only z-[60] rounded bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2'
        >
          Skip to content
        </a>
        <MotionProvider>
          <ScrollToTop />
          <ScrollProgress />
          <SiteHeader />
          {/* overflow-x-clip: slide-in animations must never widen the page on phones. */}
          <main id='main' className='overflow-x-clip'>
            {children}
          </main>
          <SiteFooter />
          <EventBanner events={bannerEvents} />
        </MotionProvider>
      </body>
    </html>
  )
}
