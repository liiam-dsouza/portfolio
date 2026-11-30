import { Head } from 'vite-react-ssg'
import { useLocation } from 'react-router-dom'
import { site } from '@data'

type Props = { title?: string; description?: string; noindex?: boolean }

export function Seo({ title, description = site.description, noindex }: Props) {
  const { pathname } = useLocation()
  const full = title ? site.seo.titleTemplate.replace('%s', title) : `${site.name} // ${site.tagline}`
  const canonical = site.url + (pathname === '/' ? '/' : pathname.replace(/\/$/, ''))
  return (
    <Head>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      {noindex && <meta name="robots" content="noindex" />}
    </Head>
  )
}
