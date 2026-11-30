import type { RouteRecord } from 'vite-react-ssg'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { ComingSoon } from '@/pages/ComingSoon'
import { pages } from '@/routes-list'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      ...pages.map((p) => ({ path: p, element: <ComingSoon name={p} /> })),
      // Prerendered so hosts can serve it as the 404 page (emitted as dist/404.html).
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
