import Link from 'next/link'
import { PageHero } from '@/components/page-hero'

export default function NotFound() {
  return (
    <PageHero
      badge='404'
      title='We couldn’t find that page'
      subtitle='It may have moved when we updated our website.'
      image='/images/backgrounds/ministries-hero.jpg'
      countdown={false}
    >
      <Link href='/' className='btn-gold mt-10'>
        Back to home
      </Link>
    </PageHero>
  )
}
