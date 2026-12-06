import 'server-only'

const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID

export type LiveStatus = {
  live: boolean
  /** The live video, when there is one. */
  url?: string
  title?: string
}

/**
 * Whether the church's YouTube channel is streaming right now. Reads the
 * channel's public /live page (no API quota): while a stream is on, that page
 * is the stream itself and is marked as live now.
 */
export async function getLiveStatus(): Promise<LiveStatus> {
  if (!CHANNEL_ID) return { live: false }
  try {
    const res = await fetch(
      `https://www.youtube.com/channel/${CHANNEL_ID}/live`,
      {
        headers: {
          'Accept-Language': 'en',
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36',
          Cookie: 'CONSENT=YES+1'
        },
        next: { revalidate: 60 }
      }
    )
    if (!res.ok) return { live: false }
    const html = await res.text()
    const videoId = html.match(
      /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/
    )?.[1]
    const liveNow = /"isLiveNow":true/.test(html)
    if (!videoId || !liveNow) return { live: false }
    const title = html
      .match(/<meta name="title" content="([^"]*)"/)?.[1]
      ?.replace(/&amp;/g, '&')
      .replace(/&#39;/g, '’')
      .replace(/&quot;/g, '"')
    return {
      live: true,
      url: `https://www.youtube.com/watch?v=${videoId}`,
      title
    }
  } catch {
    return { live: false }
  }
}
