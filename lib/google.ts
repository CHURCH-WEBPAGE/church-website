import 'server-only'

// Read on the server only, so the API key never reaches the browser.
const API_KEY = process.env.GOOGLE_API_KEY
const CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID
const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID

/** Refresh Google data at most once an hour. */
const REVALIDATE_SECONDS = 3600

export type ChurchEvent = {
  id: string
  title: string
  description?: string
  location?: string
  start: string
  end: string
  allDay: boolean
  images: string[]
}

type CalendarItem = {
  id: string
  summary?: string
  description?: string
  location?: string
  start: { dateTime?: string; date?: string }
  end: { dateTime?: string; date?: string }
  attachments?: { fileUrl: string; fileId?: string }[]
}

const driveId = (url: string) =>
  url.match(/[?&]id=([^&]+)/)?.[1] ?? url.match(/\/d\/([^/]+)/)?.[1]

/** Upcoming events from the church's public Google Calendar. */
export async function getUpcomingEvents(): Promise<ChurchEvent[] | null> {
  if (!API_KEY || !CALENDAR_ID) return null
  const params = new URLSearchParams({
    key: API_KEY,
    singleEvents: 'true',
    orderBy: 'startTime',
    timeMin: new Date().toISOString(),
    maxResults: '24'
  })
  try {
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events?${params}`,
      { next: { revalidate: REVALIDATE_SECONDS } }
    )
    if (!res.ok) throw new Error(`Calendar API ${res.status}`)
    const data: { items?: CalendarItem[] } = await res.json()
    return (data.items ?? []).map(item => ({
      id: item.id,
      title: item.summary ?? 'Church event',
      description: item.description,
      location: item.location,
      start: item.start.dateTime ?? item.start.date ?? '',
      end: item.end.dateTime ?? item.end.date ?? '',
      allDay: !item.start.dateTime,
      images: (item.attachments ?? [])
        .map(a => a.fileId ?? driveId(a.fileUrl))
        .filter((id): id is string => Boolean(id))
        .map(id => `https://drive.google.com/thumbnail?id=${id}&sz=w1200`)
    }))
  } catch (err) {
    console.error('Could not load events:', err)
    return null
  }
}

export type Sermon = { id: string; title: string; publishedAt: string }

type SearchItem = {
  id: { videoId?: string }
  snippet: { title: string; publishedAt: string }
}

const decodeEntities = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, '’')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

/** The latest videos on the church's YouTube channel. */
export async function getLatestSermons(count = 9): Promise<Sermon[] | null> {
  if (!API_KEY || !CHANNEL_ID) return null
  const params = new URLSearchParams({
    part: 'snippet',
    channelId: CHANNEL_ID,
    key: API_KEY,
    maxResults: String(count),
    order: 'date',
    type: 'video'
  })
  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?${params}`,
      { next: { revalidate: REVALIDATE_SECONDS } }
    )
    if (!res.ok) throw new Error(`YouTube API ${res.status}`)
    const data: { items?: SearchItem[] } = await res.json()
    return (data.items ?? [])
      .filter(item => item.id.videoId)
      .map(item => ({
        id: item.id.videoId!,
        title: decodeEntities(item.snippet.title),
        publishedAt: item.snippet.publishedAt
      }))
  } catch (err) {
    console.error('Could not load sermons:', err)
    return null
  }
}
