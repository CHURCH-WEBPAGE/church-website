export const site = {
  name: 'Foursquare Gospel Church, VGC',
  shortName: 'Foursquare VGC',
  url: 'https://4sqrvgc.org',
  description:
    'Foursquare VGC is a community of imperfect people who have collided with the saving grace of Jesus. Our heart is to passionately reflect God’s love in the world through inspiring gatherings, meaningful spiritual growth and volunteer work that makes a tangible difference in our community.',
  tagline:
    'Grow in your faith, learn about God’s plan for your life and be made ready for the coming of our Lord Jesus Christ.',
  address: {
    line1: 'Plot PC, Road 8B (Business Section)',
    line2: 'Victoria Garden City (VGC)',
    line3: 'Lekki Peninsula, Lagos, Nigeria'
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Foursquare+Gospel+Church+Victoria+Garden+City+Lagos',
  email: 'churchoffice@foursquarevgc.org',
  phones: [
    {
      label: 'Counselling',
      display: '+234-808-2479-604',
      tel: '+2348082479604'
    },
    { label: 'Church office', display: '+234-1-7317138', tel: '+23417317138' },
    {
      label: 'Emergencies',
      display: '+234-802-2914-305',
      tel: '+2348022914305'
    }
  ],
  whatsapp: {
    display: '+234 706 400 3124',
    url: 'https://wa.me/2347064003124'
  },
  youtube: 'https://www.youtube.com/@FoursquareChurchVGCLagos',
  /** Where "Online" / "Join live stream" goes when no stream is detected. */
  liveStream: 'https://www.youtube.com/@FoursquareChurchVGCLagos/streams',
  podcast: 'https://podcasters.spotify.com/pod/show/foursquare-vgc',
  sermonOutlines:
    'https://drive.google.com/drive/folders/1GjWv88rsR92LEcR11TNGybG9kHKG1p8q?usp=drive_link',
  prayerSchoolRecordings:
    'https://drive.google.com/drive/folders/1xOVQvuHCB5VN62FBn1_7_DazLVrTLQ8_?usp=drive_link',
  membershipForm: 'https://bit.ly/3gOCYb7',
  payLink: 'http://www.paylink.ng/FGCVGC'
} as const

export type SocialType =
  'instagram' | 'facebook' | 'youtube' | 'whatsapp' | 'tiktok' | 'podcast'

export const socials: { type: SocialType; label: string; url: string }[] = [
  {
    type: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/foursquarevgc/?hl=en'
  },
  {
    type: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/FoursquareGospelChurchVgc/'
  },
  { type: 'youtube', label: 'YouTube', url: site.youtube },
  {
    type: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/message/MK7TQXBGOBAOM1'
  },
  {
    type: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@foursquarevgc'
  },
  { type: 'podcast', label: 'Podcast', url: site.podcast }
]

/** Desktop navigation: kept short on purpose. "Give" is a separate button. */
export const mainNav = [
  { href: '/about', label: 'About' },
  { href: '/ministries', label: 'Ministries' },
  { href: '/sermons', label: 'Sermons' },
  { href: '/events', label: 'Events' },
  { href: '/gallery', label: 'Gallery' }
]

/** Weekly meetings, in Lagos time (WAT, UTC+1, no daylight saving). */
export const services = [
  {
    name: 'Worship Service',
    details:
      'Experience God’s presence in an atmosphere of worship and fellowship with other believers.',
    schedule: 'Sunday | 9:20am',
    image: '/images/services/worship.jpg',
    day: 0,
    start: [9, 20],
    end: [12, 0]
  },
  {
    name: 'Bible Study',
    details: 'Explore God’s word and grow spiritually.',
    schedule: 'Wednesday | 6:30pm',
    image: '/images/services/bible-study.webp',
    day: 3,
    start: [18, 30],
    end: [20, 0]
  },
  {
    name: 'Prayer Meeting',
    details: 'Experience the power of God through prayers.',
    schedule: 'Friday | 6:30pm',
    image: '/images/services/prayer.jpg',
    day: 5,
    start: [18, 30],
    end: [20, 0]
  }
] as const

/** staticforms.xyz access key used by the live site's forms (public by design). */
export const STATIC_FORMS_ACCESS_KEY = '9b4f7d5b-8975-43af-879d-e45e1f25592e'
