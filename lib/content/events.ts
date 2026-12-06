/**
 * Featured events with flyers, shown alongside the Google Calendar events.
 *
 * To add one: copy an entry, give it a unique `slug` (it becomes the page
 * address, /events/<slug>), put the flyer in public/images/events/, and set
 * `start`/`end` in Lagos time (+01:00). Events disappear from listings and
 * the banner once `end` has passed; their pages stay up.
 */
export type FeaturedEvent = {
  slug: string
  title: string
  /** One or two sentences for cards, the banner and link previews. */
  summary: string
  /** ISO date-time with the +01:00 Lagos offset. */
  start: string
  end: string
  location: string
  /** Main flyer, portrait, in public/images/events/. */
  flyer: string
  /**
   * 1200×630 JPEG (under ~300 KB) shown when the event's link is shared on
   * WhatsApp, Facebook, X… Without one, the flyer is used.
   */
  shareImage?: string
  /** Extra flyers, e.g. one per guest minister. */
  moreFlyers?: { image: string; caption: string }[]
  /** Short label/value facts: theme, ministers, dress code… */
  details?: { label: string; value: string }[]
  /** Longer write-up, one string per paragraph. */
  body: string[]
  /** The original announcement, if any. */
  link?: { label: string; href: string }
}

const churchAddress =
  'Foursquare Gospel Church, Plot PC 16-19, Road B, Victoria Garden City (VGC), Lagos'

export const featuredEvents: FeaturedEvent[] = [
  {
    slug: 'christmas-worship-concert-2026',
    title: 'Christmas Worship Concert',
    summary:
      'Christ Our Light: an evening of carols and worship with Omolayo and Blessing Lopez. Saturday 19 December, 5:30pm.',
    start: '2026-12-19T17:30:00+01:00',
    end: '2026-12-19T20:30:00+01:00',
    location: churchAddress,
    flyer: '/images/events/christmas-worship-concert-2026.jpg',
    shareImage: '/images/share/event-christmas-worship-concert-2026.jpg',
    moreFlyers: [
      {
        image: '/images/events/christmas-concert-omolayo.jpg',
        caption: 'Omolayo'
      },
      {
        image: '/images/events/christmas-concert-blessing-lopez.jpg',
        caption: 'Blessing Lopez'
      }
    ],
    details: [
      { label: 'Theme', value: 'Christ Our Light (John 1:4-5)' },
      { label: 'Ministering', value: 'Omolayo and Blessing Lopez' },
      { label: 'Colour of the day', value: 'White with sparkles' }
    ],
    body: [
      'Celebrate the birth of our Saviour at our Christmas Worship Concert. Come and sing the carols, lift your voice in worship and rejoice in the light that the darkness has not overcome.',
      'Gospel ministers Omolayo and Blessing Lopez join us for the evening. Come dressed in white with sparkles, and bring your family, friends and neighbours along.',
      '“In him was life; and the life was the light of men. And the light shineth in darkness; and the darkness comprehended it not.” (John 1:4-5)'
    ],
    link: {
      label: 'See it on Instagram',
      href: 'https://www.instagram.com/foursquarevgc/p/DggfbZNA276/'
    }
  },
  {
    slug: 'sunday-service-2026-12-06',
    title: 'Sunday Service: Christ Our Light',
    summary:
      'The first Sunday of December with Rev. Peter Ameadaji, opening our theme for the month: Christ Our Light. 9:20am prompt.',
    start: '2026-12-06T09:20:00+01:00',
    end: '2026-12-06T12:00:00+01:00',
    location: churchAddress,
    flyer: '/images/events/sunday-service-2026-12-06.jpg',
    shareImage: '/images/share/event-sunday-service-2026-12-06.jpg',
    details: [
      { label: 'Theme', value: 'Christ Our Light (John 1:4-5)' },
      { label: 'Minister', value: 'Rev. Peter Ameadaji, Senior Pastor' },
      { label: 'Time', value: '9:20am prompt, in person and online' }
    ],
    body: [
      'Join us for the first Sunday service of December as we begin the month’s theme, Christ Our Light, with our Senior Pastor, Rev. Peter Ameadaji.',
      'Can’t be there in person? Worship with us live on our online church and YouTube channel.'
    ],
    link: {
      label: 'See it on Instagram',
      href: 'https://www.instagram.com/foursquarevgc/p/DgkYtIzgu99/'
    }
  }
]
