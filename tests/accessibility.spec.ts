import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const KEY_A11Y_ROUTES = [
  '/',
  '/about',
  '/services/brand-activations',
  '/service-areas/hyderabad-telangana',
  '/campaigns',
  '/clients',
  '/contact',
  '/request-a-quote',
];

test.describe('WCAG 2.2 AA Accessibility Audit', () => {
  test('key commercial and conversion routes have zero critical or serious Axe violations', async ({
    page,
  }) => {
    test.setTimeout(90_000);

    for (const route of KEY_A11Y_ROUTES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(
        results.violations,
        `Accessibility violations on ${route}: ${JSON.stringify(results.violations.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })), null, 2)}`
      ).toEqual([]);
    }
  });
});
