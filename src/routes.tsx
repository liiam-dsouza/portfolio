import type { ReactElement } from 'react'
import type { RouteRecord } from 'vite-react-ssg'
import { garden, posts, projects, workshopBody, workshops } from '@data'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { About } from '@/pages/About'
import { Projects } from '@/pages/Projects'
import { ProjectPage } from '@/pages/ProjectPage'
import { Writing } from '@/pages/Writing'
import { PostPage } from '@/pages/PostPage'
import { Workshops } from '@/pages/Workshops'
import { WorkshopPage } from '@/pages/WorkshopPage'
import { Speaking } from '@/pages/Speaking'
import { Garden } from '@/pages/Garden'
import { GardenPage } from '@/pages/GardenPage'
import { Uses } from '@/pages/Uses'
import { Now } from '@/pages/Now'
import { Community } from '@/pages/Community'
import { Contact } from '@/pages/Contact'
import { Colophon } from '@/pages/Colophon'
import { Flag } from '@/pages/Flag'
import { HireMe } from '@/pages/HireMe'
import { Achievements } from '@/pages/Achievements'
import type { pages } from '@/routes-list'

const staticPages: Record<Exclude<(typeof pages)[number], 'terminal'>, ReactElement> = {
  about: <About />,
  projects: <Projects />,
  writing: <Writing />,
  workshops: <Workshops />,
  speaking: <Speaking />,
  garden: <Garden />,
  uses: <Uses />,
  now: <Now />,
  community: <Community />,
  contact: <Contact />,
  colophon: <Colophon />,
}

/** One route per MDX entry; its body loads lazily so each page ships only its own content. */
const detail = <T extends { slug: string }>(
  base: string,
  list: T[],
  page: (item: T) => Promise<ReactElement>,
) => list.map((item) => ({ path: `${base}/${item.slug}`, lazy: async () => ({ element: await page(item) }) }))

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      ...Object.entries(staticPages).map(([path, element]) => ({ path, element })),
      // Terminal code is its own chunk
      {
        path: 'terminal',
        lazy: async () => ({ Component: (await import('@/pages/TerminalPage')).TerminalPage }),
      },
      ...detail('projects', projects, async (p) => <ProjectPage project={p} Body={await p.body()} />),
      ...detail('writing', posts, async (p) => <PostPage post={p} Body={await p.body()} />),
      ...detail('garden', garden, async (g) => <GardenPage entry={g} Body={await g.body()} />),
      ...detail('workshops', workshops, async (w) => {
        const load = workshopBody(w.slug)
        return <WorkshopPage workshop={w} Body={load ? await load() : undefined} />
      }),
      // Hidden easter-egg pages (noindex, not in nav or sitemap)
      { path: 'flag', element: <Flag /> },
      { path: 'hire-me', element: <HireMe /> },
      { path: 'achievements', element: <Achievements /> },
      // Prerendered so hosts can serve it as the 404 page (emitted as dist/404.html).
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
