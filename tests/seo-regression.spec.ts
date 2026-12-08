import { expect, test } from '@playwright/test';

const OFFICIAL_ORIGIN = 'https://shredhruti.com';
const FORBIDDEN_HOST_REGEX = /localhost|127\.0\.0\.1|\.vercel\.app|shredhruti\.in/i;

test.describe('Automated SEO Regression Suite', () => {
  test('sitemap.xml, robots.txt, and every indexable route pass full technical SEO checks', async ({
    page,
    request,
  }) => {
    test.setTimeout(150_000);

    // 1. Validate robots.txt
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain(`Sitemap: ${OFFICIAL_ORIGIN}/sitemap.xml`);
    expect(robotsText).not.toContain('Disallow: /\n');

    // 2. Validate sitemap.xml and extract all indexable routes
    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();

    const locMatches = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)]
      .map((m) => (m[1] ?? '').trim())
      .filter((loc): loc is string => loc.length > 0);
    expect(locMatches.length).toBeGreaterThan(60);

    // Ensure no duplicate URLs, forbidden hosts, or draft insights in sitemap
    const uniqueLocs = new Set(locMatches);
    expect(uniqueLocs.size).toBe(locMatches.length);
    for (const loc of locMatches) {
      expect(loc.startsWith(OFFICIAL_ORIGIN), `Sitemap URL ${loc} must use ${OFFICIAL_ORIGIN}`).toBe(
        true
      );
      expect(loc).not.toMatch(FORBIDDEN_HOST_REGEX);
    }
    expect(sitemapXml).not.toContain('how-to-choose-event-staffing-agency-india');

    const routes = locMatches.map((loc) => {
      const url = new URL(loc);
      return url.pathname || '/';
    });

    const seenTitles = new Map<string, string>();
    const seenDescriptions = new Map<string, string>();
    const seenCanonicals = new Map<string, string>();
    const consoleErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    // 3. Audit every indexable route from sitemap.xml
    for (const route of routes) {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `Route ${route} must return HTTP 200`).toBe(200);

      // No unexpected redirects
      const finalPath = new URL(page.url()).pathname;
      expect(finalPath, `Route ${route} redirected unexpectedly to ${finalPath}`).toBe(route);

      // Title uniqueness & hygiene
      const title = (await page.title()).trim();
      expect(title.length, `Route ${route} missing title`).toBeGreaterThan(10);
      expect(title).not.toMatch(FORBIDDEN_HOST_REGEX);
      expect(seenTitles.has(title), `Duplicate title "${title}" on ${route} and ${seenTitles.get(title)}`).toBe(
        false
      );
      seenTitles.set(title, route);

      // Meta description uniqueness & length
      const description = (
        (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
      ).trim();
      expect(description.length, `Route ${route} missing/short description`).toBeGreaterThan(40);
      expect(description).not.toMatch(FORBIDDEN_HOST_REGEX);
      expect(
        seenDescriptions.has(description),
        `Duplicate description on ${route} and ${seenDescriptions.get(description)}`
      ).toBe(false);
      seenDescriptions.set(description, route);

      // Self-referencing canonical URL
      const expectedCanonical = route === '/' ? OFFICIAL_ORIGIN : `${OFFICIAL_ORIGIN}${route}`;
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical, `Route ${route} canonical mismatch`).toBe(expectedCanonical);
      expect(
        seenCanonicals.has(canonical!),
        `Duplicate canonical ${canonical} on ${route} and ${seenCanonicals.get(canonical!)}`
      ).toBe(false);
      seenCanonicals.set(canonical!, route);

      // Robots directive must not accidentally noindex public routes
      const robotsMeta =
        (await page.locator('meta[name="robots"]').getAttribute('content')) ?? 'index, follow';
      expect(robotsMeta.toLowerCase()).not.toContain('noindex');

      // Primary H1 check
      const h1Count = await page.locator('h1').count();
      expect(h1Count, `Route ${route} must have exactly 1 H1`).toBe(1);

      // OpenGraph metadata & social image
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
      const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
      const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(ogTitle?.length ?? 0, `Route ${route} missing og:title`).toBeGreaterThan(5);
      expect(ogDesc?.length ?? 0, `Route ${route} missing og:description`).toBeGreaterThan(20);
      expect(ogUrl, `Route ${route} og:url mismatch`).toBe(expectedCanonical);
      expect(
        ogImage?.startsWith(`${OFFICIAL_ORIGIN}/`),
        `Route ${route} og:image (${ogImage}) must use ${OFFICIAL_ORIGIN}`
      ).toBe(true);

      // JSON-LD syntax & production domain check
      const jsonLdScripts = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(jsonLdScripts.length, `Route ${route} should emit JSON-LD`).toBeGreaterThan(0);
      for (const rawJson of jsonLdScripts) {
        expect(() => JSON.parse(rawJson), `Invalid JSON-LD on ${route}`).not.toThrow();
        expect(rawJson).not.toMatch(FORBIDDEN_HOST_REGEX);
      }

      // Crawlable internal links & no broken main images
      const auditResult = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll('main img')) as HTMLImageElement[];
        const missingAlt = imgs.filter((img) => img.getAttribute('alt') === null).length;
        const brokenImgs = imgs.filter((img) => img.complete && img.naturalWidth === 0).length;
        const badLinks = Array.from(document.querySelectorAll('a[href]'))
          .map((a) => a.getAttribute('href') || '')
          .filter((href) => href === '#' || href.startsWith('javascript:'));
        return { missingAlt, brokenImgs, badLinks };
      });
      expect(auditResult.missingAlt, `Images missing alt attribute on ${route}`).toBe(0);
      expect(auditResult.brokenImgs, `Broken images on ${route}`).toBe(0);
      expect(auditResult.badLinks, `Non-crawlable hrefs on ${route}`).toEqual([]);
    }

    expect(consoleErrors).toEqual([]);
  });

  test('non-indexable, draft, and 404 routes behave correctly', async ({ page, request }) => {
    // Draft insights must return 404 and not be exposed
    const draftRes = await page.goto('/insights/how-to-choose-event-staffing-agency-india');
    expect(draftRes?.status()).toBe(404);

    // Unknown service slug must return 404
    const notFoundRes = await page.goto('/services/non-existent-seo-test');
    expect(notFoundRes?.status()).toBe(404);

    // Utility /cookies page loads cleanly and is excluded from sitemap.xml
    const cookiesRes = await page.goto('/cookies');
    expect(cookiesRes?.status()).toBe(200);
    const sitemapText = await (await request.get('/sitemap.xml')).text();
    expect(sitemapText).not.toContain(`${OFFICIAL_ORIGIN}/cookies`);
  });

  test('keyboard navigation, landmarks, and skip-to-content accessibility work', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main#main-content')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();

    await page.keyboard.press('Tab');
    const skipLink = page.locator('a[href="#main-content"]');
    await expect(skipLink).toBeFocused();
  });
});
