import { expect, test } from '@playwright/test'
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
  await expect(page.locator('section[aria-labelledby="projects-h"] li')).toHaveCount(3)
})

test('detail pages render from their index, with copy-code', async ({ page, context, browserName }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  for (const [index, link] of [
    ['/projects', /VIEW_SPEC/],
    ['/writing', /\[SAMPLE\] Example post number 1/],
    ['/garden', /Debounce/],
    ['/workshops', /Example hands-on workshop/],
  ] as const) {
    await page.goto(index)
    await page.getByRole('link', { name: link }).first().click()
    await expect(page).toHaveURL(new RegExp(`${index}/.+`))
    await expect(page.locator('h1').first()).toBeVisible()
  }
  // Direct load of a prerendered detail page (lazy route hydration)
  await page.goto('/projects/jarvis-voice-assistant')
  await expect(page.getByRole('heading', { name: /Implementation excerpt/i })).toBeVisible()
  if (browserName === 'chromium') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page
      .getByRole('button', { name: /COPY_CODE/ })
      .last()
      .click()
    await expect(page.getByRole('button', { name: /COPIED ✓/ })).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('hello, ${name}')
  }
  expect(errors).toEqual([])
})

test('tag filter narrows the garden', async ({ page }) => {
  await page.goto('/garden')
  await page.getByRole('group', { name: 'Filter by lang' }).getByRole('button', { name: 'py' }).click()
  await expect(page.locator('main li h3')).toHaveCount(1)
})
