import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { notFound } from 'next/navigation'
import { Gallery } from '@/components/gallery'
import { PageHero } from '@/components/page-hero'
import { VolunteerButton } from '@/components/volunteer-button'
import { allMinistryPages, getMinistryPage } from '@/lib/content/ministries'

export const dynamicParams = false

export function generateStaticParams() {
  return allMinistryPages.map(page => ({ slug: page.slug }))
}

export async function generateMetadata({
  params
}: PageProps<'/ministries/[slug]'>): Promise<Metadata> {
  const page = getMinistryPage((await params).slug)
  if (!page) return {}
  return pageMetadata({
    title: page.pageTitle,
    description: page.heroSubtitle ?? page.summary,
    path: `/ministries/${page.slug}`,
    image: `/images/share/ministry-${page.slug}.jpg`,
    noindex: page.unlisted
  })
}

export default async function MinistryPage({
  params
}: PageProps<'/ministries/[slug]'>) {
  const page = getMinistryPage((await params).slug)
  if (!page) notFound()

  return (
    <>
      <PageHero
        title={page.pageTitle}
        subtitle={page.heroSubtitle}
        image={page.heroImage}
        position={page.heroPosition}
        breadcrumb={{ href: '/ministries', label: 'Ministries' }}
      />

      <section className='section'>
        <div className='container-site grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-7'>
            <h2 className='section-title mb-6'>About Ministry</h2>
            <div className='rich-text'>{page.body}</div>
          </div>

          {page.join && (
            <aside className='lg:col-span-5'>
              <div className='rounded-2xl bg-stone-50 p-8 ring-1 ring-stone-200 lg:sticky lg:top-28'>
                <h2 className='font-display text-2xl font-bold'>
                  Join Ministry
                </h2>
                <dl className='mt-6 space-y-6'>
                  <div>
                    <dt className='text-sm font-semibold tracking-wide text-stone-500 uppercase'>
                      Required skills
                    </dt>
                    <dd className='mt-1 text-stone-800'>
                      {page.join.skills || 'None required to join'}
                    </dd>
                  </div>
                  <div>
                    <dt className='text-sm font-semibold tracking-wide text-stone-500 uppercase'>
                      Contact information
                    </dt>
                    <dd className='mt-2 space-y-3'>
                      {page.join.contacts.map(c => (
                        <p key={c.name}>
                          <span className='block font-medium'>{c.name}</span>
                          {c.email && (
                            <a
                              href={`mailto:${c.email}`}
                              className='text-brand underline-offset-2 hover:underline'
                            >
                              {c.email}
                            </a>
                          )}
                        </p>
                      ))}
                      {page.join.note && (
                        <p className='rich-text text-sm'>{page.join.note}</p>
                      )}
                    </dd>
                  </div>
                </dl>
                <VolunteerButton className='btn-primary mt-8 w-full'>
                  Join Ministry
                </VolunteerButton>
              </div>
            </aside>
          )}
        </div>
      </section>

      {page.gallery && <Gallery {...page.gallery} />}
    </>
  )
}
