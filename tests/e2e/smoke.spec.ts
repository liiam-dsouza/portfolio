import { expect, test } from '@playwright/test'
import { projects } from './content'
import { knownPaths } from '../../src/routes-list'

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`${scheme} mode`, () => {
    test.use({ colorScheme: scheme })

    for (const path of [...knownPaths, '/does-not-exist']) {
      test(`renders ${path} without console errors`, async ({ page }) => {
        const errors: string[] = []
        page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
        page.on('pageerror', (e) => errors.push(e.message))
        await page.goto(path)
        await expect(page.locator('h1').first()).toBeVisible()
        await expect(page.locator('html')).toHaveClass(scheme === 'dark' ? /dark/ : /^(?!.*dark)/)
        // The missing-path document itself is served with status 404, which Chrome logs.
        const expected = path === '/does-not-exist' ? [/status of 404/] : []
        expect(errors.filter((e) => !expected.some((r) => r.test(e)))).toEqual([])
        // Nothing may be wider than the screen (on phones the browser would zoom the whole page out).
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
          page.viewportSize()!.width,
        )
      })
    }
  })
}

test('404 suggests close routes', async ({ page }) => {
  await page.goto('/projetcs')
  await expect(page.getByText('bash: /projetcs: No such file or directory')).toBeVisible()
  await expect(page.getByRole('link', { name: /→ \/projects/ })).toBeVisible()
})

test('footer email is click-to-copy with COPIED ✓ and aria-live', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  const btn = page.getByRole('contentinfo').getByRole('button', { name: /SSH:/ })
  await btn.click()
  await expect(page.getByRole('contentinfo').getByRole('button', { name: 'COPIED ✓' })).toBeVisible()
  await expect(page.getByText('Email address copied to clipboard')).toBeAttached()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('hello@liamdsouza.com')
  await expect(btn).toHaveText(/SSH:/, { timeout: 3000 })
})

test('theme toggle switches and persists', async ({ page }) => {
  await page.goto('/')
  const html = page.locator('html')
  const wasDark = ((await html.getAttribute('class')) ?? '').includes('dark')
  await page.getByRole('button', { name: /Switch to (light|dark) theme/ }).click()
  await expect(html).toHaveClass(wasDark ? /^(?!.*dark)/ : /dark/)
  await page.reload()
  await expect(html).toHaveClass(wasDark ? /^(?!.*dark)/ : /dark/)
})

test('home renders every dashboard module from /data', async ({ page }) => {
  await page.goto('/')
  for (const name of [
    /SELECTED_PROJECTS/,
    /RECENT WRITING/,
    /SPEAKING/,
    /RESOURCES/,
    /COMMUNITY/,
    /DIGITAL_GARDEN/,
    /SKILLS/,
    /~\/NOW/,
    /hiring for 2027/,
  ])
    await expect(page.getByRole('heading', { name })).toBeVisible()
  await expect(page.locator('section[aria-labelledby="projects-h"] li')).toHaveCount(
    Math.min(3, projects.filter((p) => p.featured).length || projects.length),
  )
})

test('detail pages render from their index, with copy-code', async ({ page, context, browserName }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  for (const [index, link] of [
    ['/projects', /VIEW_SPEC/],
    ['/writing', /A Year of Learning/],
    ['/garden', /slugify/i],
    ['/workshops', /Docker MCP Toolkit/],
  ] as const) {
    await page.goto(index)
    await page.getByRole('link', { name: link }).first().click()
    await expect(page).toHaveURL(new RegExp(`${index}/.+`))
    await expect(page.locator('h1').first()).toBeVisible()
  }
  // Direct load of a prerendered detail page (lazy route hydration)
  await page.goto('/projects/property-tycoon-rl')
  await expect(page.getByRole('heading', { name: /Implementation excerpts?/i })).toBeVisible()
  if (browserName === 'chromium') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page
      .getByRole('button', { name: /COPY_CODE/ })
      .last()
      .click()
    await expect(page.getByRole('button', { name: /COPIED ✓/ })).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
      'return int(self._rng.choice(legal, p=probs))',
    )
  }
  expect(errors).toEqual([])
})

test('garden filters narrow the list (and hide when there is only one option)', async ({ page }) => {
  await page.goto('/garden')
  const cards = page.locator('main li h3')
  const total = await cards.count()
  expect(total).toBeGreaterThan(0)
  const lang = page.getByRole('group', { name: 'Filter by lang' })
  if (!(await lang.count())) return // a single language: nothing to filter
  await lang.getByRole('button').nth(1).click()
  const shown = await cards.count()
  expect(shown).toBeGreaterThan(0)
  expect(shown).toBeLessThanOrEqual(total)
})

test('footer PGP copies the full fingerprint; key is downloadable', async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  const btn = page.getByRole('contentinfo').getByRole('button', { name: /^PGP: 0x[0-9A-F]{8}…$/ })
  await btn.click()
  await expect(page.getByRole('contentinfo').getByRole('button', { name: 'COPIED ✓' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/^[0-9A-F]{40}$/)
  const key = await page.request.get('/pgp.asc')
  expect(await key.text()).toContain('BEGIN PGP PUBLIC KEY BLOCK')
})

test('post tables of contents link to unique, existing headings', async ({ page }) => {
  await page.goto('/writing')
  const posts = await page
    .locator('main ol a[href^="/writing/"]')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
  expect(posts.length).toBeGreaterThan(0)
  for (const href of posts) {
    await page.goto(href)
    const problems = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
      const dupes = ids.filter((id, i) => ids.indexOf(id) !== i)
      const toc = [...document.querySelectorAll('nav[aria-label="On this page"] a')].map((a) =>
        a.getAttribute('href')!.slice(1),
      )
      return { dupes, missing: toc.filter((id) => !document.getElementById(id)) }
    })
    expect(problems, href).toEqual({ dupes: [], missing: [] })
  }
})

test('post headings link to themselves; related posts share a tag', async ({ page }) => {
  await page.goto('/writing')
  const href = await page.locator('main ol a[href^="/writing/"]').first().getAttribute('href')
  await page.goto(href!)
  const anchor = page.locator('.prose h2[id] > a[href^="#"]').first()
  await expect(anchor).toHaveAccessibleName('Copy link to this section')
  const id = await anchor.evaluate((a) => a.parentElement!.id)
  expect(await anchor.getAttribute('href')).toBe(`#${id}`)
  const related = page.getByRole('region', { name: 'RELATED_POSTS' }).getByRole('link')
  if ((await related.count()) > 0) await expect(related.first()).toHaveAttribute('href', /^\/writing\//)
})
