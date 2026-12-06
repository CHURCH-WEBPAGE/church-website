import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { GalleryBrowser, type GalleryAlbum } from '@/components/gallery-browser'
import { PageHero, SectionHeading } from '@/components/page-hero'

export const metadata: Metadata = pageMetadata({
  title: 'Gallery',
  description:
    'Photos from services, programmes and ministry life at Foursquare Gospel Church, VGC.',
  path: '/gallery',
  image: '/images/share/gallery.jpg'
})

const albums: GalleryAlbum[] = [
  { key: 'home', label: 'Church Life', count: 8 },
  { key: 'children', label: 'Children', count: 20 },
  { key: 'teenagers', label: 'Teenagers', count: 8 },
  { key: 'youths', label: 'Youths', count: 13 },
  { key: 'women', label: 'Women', count: 24 },
  { key: 'men', label: 'Men', count: 6 }
]

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image='/images/hero/5.webp'
        badge='Gallery'
        title='Moments from our family'
        highlight='family'
        subtitle='Worship, fellowship and ministry life at Foursquare VGC, captured across every age and stage.'
      />
      <section className='section'>
        <div className='container-site'>
          <SectionHeading
            eyebrow='Our Pictures'
            title='Life Together At VGC'
            highlight='VGC'
            description='Pick an album, or browse them all. Tap any photo to view it full screen.'
          />
          <GalleryBrowser albums={albums} />
        </div>
      </section>
    </>
  )
}
