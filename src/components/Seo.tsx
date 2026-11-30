import { Head } from 'vite-react-ssg'
import { useLocation } from 'react-router-dom'
import { site } from '@data'

type Props = {
  title?: string
  description?: string
  noindex?: boolean
  type?: 'website' | 'article' | 'profile'
  canonical?: string
  jsonLd?: Record<string, unknown>
}

/** Path of the build-generated OG image for a route (scripts/postbuild.ts writes the same path). */
export const ogImagePath = (pathname: string) =>
  `/og${pathname === '/' ? '/index' : pathname.replace(/\/$/, '')}.png`

export const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  description: site.description,
  sameAs: site.socials.map((s) => s.url),
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Queensland University of Technology' },
}

export function Seo({
  title,
  description = site.description,
  noindex,
  type = 'website',
  canonical,
  jsonLd,
}: Props) {
  const { pathname } = useLocation()
  const full = title ? site.seo.titleTemplate.replace('%s', title) : `${site.name} // ${site.tagline}`
  const url = canonical ?? site.url + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''))
  const image = site.url + ogImagePath(pathname)
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="alternate" type="application/rss+xml" title={`${site.name} // writing`} href="/rss.xml" />
      <link rel="alternate" type="application/rss+xml" title={`${site.name} // garden`} href="/garden.xml" />
      {noindex && <meta name="robots" content="noindex" />}
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Head>
  )
}
