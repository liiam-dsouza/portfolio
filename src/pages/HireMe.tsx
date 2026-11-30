import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { eggs } from '@data'
import { Seo } from '@/components/Seo'
import { Page } from '@/components/PageHeader'
import { unlock } from '@/lib/achievements'

/** Hidden /hire-me: a wink, then on to /contact. */
export function HireMe() {
  const navigate = useNavigate()
  useEffect(() => {
    unlock('hire-me')
    const t = setTimeout(() => navigate('/contact', { replace: true }), 1800)
    return () => clearTimeout(t)
  }, [navigate])
  return (
    <Page>
      <Seo title="/hire-me" noindex canonical="https://liamdsouza.com/contact" />
      <h1 className="caret text-h1 font-bold">{eggs.hireMe}</h1>
      <Link to="/contact" className="mt-6 inline-block font-bold text-accent underline">
        cd /contact
      </Link>
    </Page>
  )
}
