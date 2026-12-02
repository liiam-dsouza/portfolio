import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { knownPaths } from '../../src/routes-list'

const detail = [
  '/projects/property-tycoon-rl',
  '/projects/pawpedia',
  '/projects/visual-studio-code-configuration',
  '/writing/year-in-review',
  '/writing/sample-post-1',
  '/garden/sample-debounce',
  '/workshops/docker-n8n',
  '/workshops/pokedex-agent',
  '/does-not-exist',
  '/flag',
]

// WCAG 2.2 AA (§11). Runs in both themes; colour contrast included.
for (const scheme of ['light', 'dark'] as const) {
  test.describe(`a11y ${scheme}`, () => {
    test.use({ colorScheme: scheme })
    for (const path of [...knownPaths, ...detail]) {
      test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
        await page.goto(path)
        await page.locator('html[data-hydrated]').waitFor({ state: 'attached' })
        const { violations } = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        const summary = violations.map(
          (v) =>
            `${v.id} (${v.impact}): ${v.nodes
              .map((n) => n.target.join(' '))
              .slice(0, 3)
              .join(' | ')}`,
        )
        expect(summary).toEqual([])
      })
    }
  })
}
