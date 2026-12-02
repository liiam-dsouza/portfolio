import { expect, test, type Page } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })
test.skip(({ isMobile }) => isMobile, 'keyboard eggs are desktop-only')

/** Hydrated, boot skipped, and the idle-loaded egg layer mounted (its toaster is present). */
async function ready(page: Page, path = '/?boot=0') {
  await page.goto(path)
  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
  await page.locator('section[aria-label^="Notifications"]').waitFor({ state: 'attached', timeout: 5000 })
}

test('konami code unlocks hidden themes in the palette', async ({ page }) => {
  await ready(page)
  for (const k of [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
  ])
    await page.keyboard.press(k)
  await expect(page.getByText(/cheat code accepted/)).toBeVisible()
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog', { name: 'Command palette' })).toBeVisible()
  await page.keyboard.type('>phosphor')
  await expect(page.getByRole('option', { name: /phosphor/ })).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('html')).toHaveAttribute('data-alt', 'phosphor')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-alt', 'phosphor') // pre-paint, no flash
})

test('five logo clicks launch the rocket', async ({ page }) => {
  await ready(page, '/about')
  const logo = page.locator('[data-logo]')
  for (let i = 0; i < 5; i++) await logo.click()
  await expect(page.getByText('T-3')).toBeVisible()
  await expect(page.getByText(/Ad astra/)).toBeVisible()
})

test('mini-CTF: secrets → base64 → /flag', async ({ page }) => {
  await ready(page)
  expect(await (await page.request.get('/robots.txt')).text()).toContain('/humans.txt')
  expect(await (await page.request.get('/humans.txt')).text()).toContain('.well-known')
  expect(await (await page.request.get('/.well-known/security.txt')).text()).toContain('~/.secrets')
  await page.keyboard.press('`')
  const input = page.getByRole('textbox', { name: 'Command' })
  await input.fill('cat ~/.secrets')
  await input.press('Enter')
  const log = page.getByRole('log')
  const b64 = (await log.innerText()).match(/^[A-Za-z0-9+/=]{40,}$/m)![0]
  await input.fill(`base64 -d ${b64}`)
  await input.press('Enter')
  const flag = (await log.innerText()).match(/flag\{[^}]+\}/)![0]
  await page.goto('/flag')
  await page.getByRole('textbox', { name: 'Flag' }).fill('flag{nope}')
  await page.getByRole('button', { name: 'SUBMIT_FLAG' }).click()
  await expect(page.getByText(/ACCESS DENIED/)).toBeVisible()
  await page.getByRole('textbox', { name: 'Flag' }).fill(flag)
  await page.getByRole('button', { name: 'SUBMIT_FLAG' }).click()
  await expect(page.getByText('FLAG ACCEPTED ✓')).toBeVisible()
})

test('screensaver shows and any key dismisses it; achievements count', async ({ page }) => {
  await ready(page, '/now')
  await page.evaluate(() => dispatchEvent(new Event('egg:screensaver')))
  const saver = page.getByText(/sleep 60/)
  await expect(saver).toBeVisible()
  await page.waitForTimeout(400)
  await page.keyboard.press('Shift')
  await expect(saver).toBeHidden()
  await page.goto('/hire-me')
  await expect(page).toHaveURL(/\/contact$/, { timeout: 5000 })
  await page.keyboard.press('`')
  const input = page.getByRole('textbox', { name: 'Command' })
  await input.fill('achievements')
  await input.press('Enter')
  await expect(page.getByRole('log')).toContainText('[✓] Bold move')
})

test('eggs stay quiet with effects off', async ({ page }) => {
  await ready(page, '/about')
  await page.getByRole('button', { name: /EFFECTS: ON/ }).click()
  const logo = page.locator('[data-logo]')
  for (let i = 0; i < 5; i++) await logo.click()
  await expect(page.getByText(/Ad astra/)).toBeVisible() // toast still announces it
  await expect(page.getByText('T-3')).toHaveCount(0) // but no animation
})

test('achievements page tracks progress live', async ({ page }) => {
  await ready(page, '/achievements')
  const unlocked = page.getByText('[✓] UNLOCKED')
  await expect(unlocked.first()).toBeVisible() // Trophy room, for visiting
  const before = await unlocked.count() // Night owl may also be in, depending on the hour
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog', { name: 'Command palette' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(unlocked).toHaveCount(before + 1) // Power user
  await expect(page.getByRole('progressbar', { name: 'Achievements found' })).toHaveAttribute(
    'aria-valuenow',
    String(before + 1),
  )
})

test('footer uptime ticks, fortune rerolls, photo glitch counts', async ({ page }) => {
  await ready(page, '/about')
  const footer = page.getByRole('contentinfo')
  await expect(footer).toContainText(/UP \d+d \d\d:\d\d:\d\d/)
  const fortune = footer.getByRole('button', { name: /\$ fortune/ })
  await fortune.click()
  await expect(page.getByText(/ACHIEVEMENT ✓ Fortune seeker/)).toBeVisible()
  await page.locator('figure.glitch').hover()
  await expect(page.getByText(/ACHIEVEMENT ✓ Glitch/)).toBeVisible()
})
