/** Lagos is on West Africa Time: UTC+1 all year, no daylight saving. */
const LAGOS_OFFSET_MS = 60 * 60 * 1000
const WEEK_MS = 7 * 24 * 60 * 60 * 1000

/**
 * The next time (as a UTC timestamp) a weekly meeting starts, given its
 * weekday (0 = Sunday) and wall-clock start time in Lagos.
 */
export function nextOccurrence(
  day: number,
  hour: number,
  minute: number,
  now = Date.now()
): number {
  const lagos = new Date(now + LAGOS_OFFSET_MS)
  const daysAhead = (day - lagos.getUTCDay() + 7) % 7
  let start =
    Date.UTC(
      lagos.getUTCFullYear(),
      lagos.getUTCMonth(),
      lagos.getUTCDate() + daysAhead,
      hour,
      minute
    ) - LAGOS_OFFSET_MS
  if (start <= now) start += WEEK_MS
  return start
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Formats a UTC timestamp as Lagos wall-clock time for Google Calendar. */
function gcalLocal(ts: number) {
  const d = new Date(ts + LAGOS_OFFSET_MS)
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00`
}

/** A Google Calendar link that adds a weekly recurring meeting. */
export function weeklyCalendarLink({
  name,
  details,
  location,
  day,
  start,
  end
}: {
  name: string
  details: string
  location: string
  day: number
  start: readonly [number, number]
  end: readonly [number, number]
}) {
  const startTs = nextOccurrence(day, start[0], start[1])
  const endTs =
    startTs + ((end[0] - start[0]) * 60 + (end[1] - start[1])) * 60_000
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: name,
    details,
    location,
    dates: `${gcalLocal(startTs)}/${gcalLocal(endTs)}`,
    ctz: 'Africa/Lagos',
    recur: 'RRULE:FREQ=WEEKLY'
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

/** A Google Calendar link for a one-off event with ISO start and end times. */
export function eventCalendarLink({
  name,
  location,
  start,
  end
}: {
  name: string
  location?: string
  start: string
  end: string
}) {
  const fmt = (iso: string) =>
    new Date(iso)
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}/, '')
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: name,
    dates: `${fmt(start)}/${fmt(end)}`,
    ...(location ? { location } : {})
  })
  return `https://calendar.google.com/calendar/render?${params}`
}
