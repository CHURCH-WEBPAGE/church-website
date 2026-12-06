import 'server-only'
import { featuredEvents, type FeaturedEvent } from '@/lib/content/events'
import { getUpcomingEvents } from '@/lib/google'

/** One event, whether it was featured by hand or comes from Google Calendar. */
export type SiteEvent = {
  slug: string
  title: string
  summary: string
  start: string
  end: string
  allDay: boolean
  location?: string
  /** Portrait flyer (featured events). */
  flyer?: string
  /** Landscape image (calendar attachments). */
  image?: string
  featured?: FeaturedEvent
  /** Plain-text description from Google Calendar. */
  description?: string
}

const stripTags = (html: string) =>
  html
    .replace(/<br\s*\/?>|<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ')
    .trim()

const fromFeatured = (e: FeaturedEvent): SiteEvent => ({
  slug: e.slug,
  title: e.title,
  summary: e.summary,
  start: e.start,
  end: e.end,
  allDay: false,
  location: e.location,
  flyer: e.flyer,
  featured: e
})

/**
 * Every event that hasn't finished yet, soonest first. Featured events win
 * over a calendar entry with the same title on the same day.
 */
export async function getEvents(): Promise<{
  events: SiteEvent[]
  /** False when Google Calendar couldn't be reached. */
  calendarOk: boolean
}> {
  const now = Date.now()
  const calendar = await getUpcomingEvents()
  const featured = featuredEvents.map(fromFeatured)
  const sameDay = (a: string, b: string) => a.slice(0, 10) === b.slice(0, 10)

  const fromCalendar: SiteEvent[] = (calendar ?? [])
    .filter(
      c =>
        !featured.some(
          f =>
            sameDay(f.start, c.start) &&
            f.title.toLowerCase() === c.title.toLowerCase()
        )
    )
    .map(c => {
      const description = c.description ? stripTags(c.description) : undefined
      return {
        slug: `cal-${c.id}`,
        title: c.title,
        summary: description?.split('\n')[0]?.slice(0, 180) ?? '',
        description,
        start: c.start,
        end: c.end,
        allDay: c.allDay,
        location: c.location,
        image: c.images[0]
      }
    })

  const events = [...featured, ...fromCalendar]
    .filter(e => new Date(e.end).getTime() > now)
    .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))

  return { events, calendarOk: calendar !== null }
}

/** One event by its slug, including featured events that have passed. */
export async function getEvent(slug: string): Promise<SiteEvent | undefined> {
  const featured = featuredEvents.find(e => e.slug === slug)
  if (featured) return fromFeatured(featured)
  if (!slug.startsWith('cal-')) return undefined
  const { events } = await getEvents()
  return events.find(e => e.slug === slug)
}

const tz = 'Africa/Lagos'
export const formatDay = new Intl.DateTimeFormat('en-GB', {
  timeZone: tz,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
})
export const formatShortDay = new Intl.DateTimeFormat('en-GB', {
  timeZone: tz,
  weekday: 'short',
  day: 'numeric',
  month: 'short'
})
export const formatTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: tz,
  hour: 'numeric',
  minute: '2-digit',
  hour12: true
})
