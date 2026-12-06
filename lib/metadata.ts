import type { Metadata } from 'next'
import { site } from '@/lib/site'

/**
 * The address the site is served from. Link previews (WhatsApp, Facebook,
 * X, LinkedIn…) need absolute image URLs, so set SITE_URL when deploying
 * anywhere other than the live domain.
 */
export const siteUrl = new URL(process.env.SITE_URL || site.url)

type ShareImage = { url: string; width: number; height: number; alt: string }

/**
 * Title, description and link-preview tags for one page. Next.js replaces
 * (rather than merges) `openGraph` between layouts and pages, so every page
 * builds the full set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = '/images/share/home.jpg',
  imageAlt,
  images,
  type = 'website',
  noindex = false,
  generatedImage = false
}: {
  /** Page title; the layout template adds " | Foursquare VGC". Omit for the home page. */
  title?: string
  description: string
  /** The page's path, e.g. `/about`. */
  path: string
  /** A 1200×630 image under ~300 KB, so WhatsApp shows it. */
  image?: string
  imageAlt?: string
  /** Use instead of `image` for images that aren't 1200×630. */
  images?: ShareImage[]
  type?: 'website' | 'article'
  noindex?: boolean
  /** Leave images out so the route's own opengraph-image file is used. */
  generatedImage?: boolean
}): Metadata {
  const fullTitle = title ? `${title} | ${site.shortName}` : site.name
  const shareImages = images ?? [
    { url: image, width: 1200, height: 630, alt: imageAlt ?? fullTitle }
  ]
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: 'en_NG',
      title: fullTitle,
      description,
      ...(generatedImage ? {} : { images: shareImages })
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(generatedImage ? {} : { images: shareImages.map(i => i.url) })
    },
    ...(noindex ? { robots: { index: false } } : {})
  }
}
