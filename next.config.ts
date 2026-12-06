import type { NextConfig } from 'next'

// Paths used by the previous (React) version of the site, kept working so
// existing links and search results don't break.
const legacyMinistryPaths: Record<string, string> = {
  'women-ministry': 'women',
  'men-ministry': 'men',
  'children-ministry': 'children',
  'teenagers-ministry': 'teenagers',
  'youth-ministry': 'youth',
  'family-ministry': 'family',
  'mission-and-evangelism': 'mission-and-evangelism',
  multimedia: 'multimedia',
  prayers: 'prayer',
  'tim-corps': 'tim-corps',
  'hall-of-mentorship': 'hall-of-mentorship',
  'the-comfort-centre': 'the-comfort-centre'
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }]
  },
  async redirects() {
    return Object.entries(legacyMinistryPaths).map(([from, to]) => ({
      source: `/${from}`,
      destination: `/ministries/${to}`,
      permanent: true
    }))
  }
}

export default nextConfig
