import { getLiveStatus } from '@/lib/live'

/** Live-stream status for the site's "Join live stream" prompts. */
export async function GET() {
  return Response.json(await getLiveStatus(), {
    headers: { 'Cache-Control': 'public, max-age=30, s-maxage=60' }
  })
}
