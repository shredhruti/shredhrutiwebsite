import { expect, test } from '@playwright/test';

const all44Routes = [
  '/',
  '/about',
  '/founder',
  '/services',
  '/service-areas',
  '/service-areas/hyderabad-telangana',
  '/industries',
  '/campaigns',
  '/insights',
  '/insights/how-to-plan-brand-activation-in-india',
  '/insights/retail-product-sampling-execution-guide',
  '/insights/exhibition-staffing-and-lookwalker-btl-guide',
  '/clients',
  '/join-our-team',
  '/contact',
  '/request-a-quote',
  '/faq',
  '/privacy-policy',
  '/terms-and-conditions',
  // 9 services
  '/services/brand-activations',
  '/services/promotional-campaigns',
  '/services/event-staffing',
  '/services/retail-promotions',
  '/services/product-launches',
  '/services/community-activations',
  '/services/btl-marketing',
  '/services/exhibitions-events',
  '/services/lead-generation',
  // 12 industries
  '/industries/fmcg-consumer-goods',
  '/industries/retail-shopping-malls',
  '/industries/food-beverages',
  '/industries/automobile',
  '/industries/education',
  '/industries/healthcare-wellness',
  '/industries/jewellery-fashion',
  '/industries/ecommerce-quick-commerce',
  '/industries/electronics-appliances',
  '/industries/sports-entertainment',
  '/industries/corporate-events',
  '/industries/real-estate-communities',
  // 10 campaigns
  '/campaigns/himalaya-mothers-day',
  '/campaigns/live-sports-event',
  '/campaigns/kinder-creamy-sampling',
  '/campaigns/ibaco-vouchers',
  '/campaigns/orchids-parent-outreach',
  '/campaigns/cmr-bike-lookwalkers',
  '/campaigns/ktm-mall-launch',
  '/campaigns/kushals-walking-activation',
  '/campaigns/swiggy-instamart-community',
  '/campaigns/mebaz-festive-activation',
  '/campaigns/ikea-store-support',
  '/campaigns/euler-stormev-showcase',
  '/campaigns/reebok-retail-promotion',
  '/campaigns/st-andrews-community-outreach',
  '/campaigns/upgrad-corporate-outreach',
  '/campaigns/dbs-bank-outreach',
  '/campaigns/kapil-corporate-booth',
  '/campaigns/max-balloon-activation',
  '/campaigns/volvo-mall-showcase',
  '/campaigns/suzuki-exchange-mela',
  '/campaigns/dabur-vatika-display',
  '/campaigns/cascades-corporate-event',
  '/campaigns/corporate-onam-welcome',
  '/campaigns/viyara-outdoor-promotion',
  '/campaigns/female-event-staffing-team',
  '/campaigns/novotel-event-staffing',
  '/campaigns/western-digital-exhibition',
  '/campaigns/care-hospitals-promotion',
  '/campaigns/miles-education-lookwalker',
  '/campaigns/diabetes-medical-camp',
  '/campaigns/decathlon-corporate-cricket',
  '/campaigns/van-heusen-store-opening',
  '/campaigns/royal-crown-luxury-event',
];

test('all 44 content routes load cleanly with unique title, H1, and zero console errors', async ({
  page,
}) => {
  test.setTimeout(90_000);
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => {
    pageErrors.push(err.message);
  });

  const titles = new Set<string>();

  for (const route of all44Routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status(), `Route ${route} should return 200`).toBe(200);

    const title = await page.title();
    expect(title.length, `Route ${route} should have a title`).toBeGreaterThan(5);
    titles.add(title);

    const h1Count = await page.locator('h1').count();
    expect(h1Count, `Route ${route} should have exactly one H1`).toBe(1);

    const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(metaDesc?.length ?? 0, `Route ${route} should have meta description`).toBeGreaterThan(10);
  }

  expect(titles.size).toBe(all44Routes.length);
  expect(consoleErrors).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('unknown slugs return branded 404 page', async ({ page }) => {
  const res = await page.goto('/services/non-existent-service');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('This page seems to have stepped away.')).toBeVisible();
});

test('campaign portfolio filters work', async ({ page }) => {
  await page.goto('/campaigns');
  await expect(page.locator('main h3')).toHaveCount(33);

  await page.getByRole('button', { name: 'Community activations' }).click();
  await expect(page.locator('main h3')).toHaveCount(4);

  await page.getByRole('button', { name: /All Campaigns/i }).click();
  await expect(page.locator('main h3')).toHaveCount(33);
});

test('FAQ accordion toggles cleanly', async ({ page }) => {
  await page.goto('/faq');
  const secondQuestion = page.getByRole('button', { name: 'What is brand activation?' });
  await expect(secondQuestion).toHaveAttribute('aria-expanded', 'false');
  await secondQuestion.click();
  await expect(secondQuestion).toHaveAttribute('aria-expanded', 'true');
});

test('hero slideshow manual controls, pause toggle, and all 7 slides work on mobile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  const pauseBtn = page.getByRole('button', { name: /Pause background slideshow/i });
  await expect(pauseBtn).toHaveAttribute('aria-pressed', 'false');
  await pauseBtn.click();
  await expect(page.getByRole('button', { name: /Play background slideshow/i })).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  for (let i = 1; i <= 7; i++) {
    const slideBtn = page.getByRole('button', { name: new RegExp(`^Slide ${i}:`, 'i') });
    await slideBtn.click();
    await expect(slideBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText(`0${i} / 07`)).toBeVisible();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `artifacts/qa/mobile-slide-${i}.png`, fullPage: false });
  }
});

test('conversion forms validate locally and prepare WhatsApp handoff alongside floating WhatsApp widget', async ({
  page,
}) => {
  // Contact form + floating WhatsApp button
  await page.goto('/contact');
  const floatingWa = page.getByRole('link', {
    name: 'Chat with Shre Dhruti Agency on WhatsApp',
  });
  await expect(floatingWa).toBeVisible();
  await expect(floatingWa).toHaveAttribute('href', /https:\/\/wa\.me\/918688321599/);

  await page.getByRole('button', { name: 'Send via WhatsApp' }).click();
  await expect(page.getByText('Please complete this field.').first()).toBeVisible();

  await page.getByLabel(/Full Name/i).fill('Ananya Rao');
  await page.getByLabel(/Email Address/i).fill('ananya@example.com');
  await page.getByLabel(/Phone Number/i).fill('+91 98765 43210');
  await page.getByLabel(/Subject/i).fill('Retail sampling enquiry');
  await page.getByLabel(/Message/i).fill('Looking for 8 promoters for a weekend mall activation.');
  await page.getByLabel(/I have read the Privacy Policy/i).check();
  await page.getByRole('button', { name: 'Send via WhatsApp' }).click();

  await expect(
    page.getByText(
      'Your message is ready on WhatsApp. Click "Send on WhatsApp" below if WhatsApp did not open automatically, or copy the message.'
    )
  ).toBeVisible();
  const whatsappHref = await page
    .getByRole('link', { name: 'Send on WhatsApp' })
    .getAttribute('href');
  expect(whatsappHref).toContain('https://wa.me/918688321599?text=');
  expect(whatsappHref).toContain(encodeURIComponent('Ananya Rao'));

  // Quote form
  await page.goto('/request-a-quote');
  await page.getByLabel(/Contact Name/i).fill('Vikram Mehta');
  await page.getByLabel(/Company \/ Brand Name/i).fill('Acme Consumer');
  await page.getByLabel(/Email Address/i).fill('vikram@acme.example');
  await page.getByLabel(/Phone Number/i).fill('+91 98765 43210');
  await page.getByLabel(/Primary Service Required/i).selectOption('Brand Activations');
  await page.getByLabel(/Campaign Type \/ Format/i).fill('Mall Sampling');
  await page.getByLabel(/Proposed Location/i).fill('Hyderabad');
  await page.getByLabel(/Campaign Brief/i).fill('Weekend activation across 2 malls.');
  await page.getByLabel(/I have read the Privacy Policy/i).check();
  await page.getByRole('button', { name: 'Send Quote via WhatsApp' }).click();
  await expect(page.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute(
    'href',
    /https:\/\/wa\.me\/918688321599\?text=/
  );

  // Recruitment form
  await page.goto('/join-our-team');
  await page.getByLabel(/Full Name/i).fill('Priya Sharma');
  await page.getByLabel(/City \/ Location/i).fill('Hyderabad');
  await page.getByLabel(/Email Address/i).fill('priya@example.com');
  await page.getByLabel(/Phone Number/i).fill('+91 98765 43210');
  await page.getByLabel(/Preferred Role/i).selectOption('Brand Promoter');
  await page.getByLabel(/Relevant Experience/i).fill('1 year retail events');
  await page.getByLabel(/Availability/i).fill('Weekends');
  await page.getByLabel(/Languages Spoken/i).fill('English, Hindi');
  await page.getByLabel(/I have read the Privacy Policy/i).check();
  await page.getByRole('button', { name: 'Apply via WhatsApp' }).click();
  await expect(page.getByRole('link', { name: 'Send on WhatsApp' })).toHaveAttribute(
    'href',
    /https:\/\/wa\.me\/918688321599\?text=/
  );
});

test('responsive check across 320px to 2560px with zero horizontal overflow and QA screenshots', async ({
  page,
}) => {
  test.setTimeout(90_000);
  const widths = [
    320, 360, 375, 390, 393, 414, 430, 480, 640, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920,
    2560,
  ];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(hasOverflow, `Homepage should have no horizontal overflow at ${width}px`).toBe(false);
  }

  // 320px compact mobile check
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/home-mobile-320.png', fullPage: false });

  // Mobile drawer check at 390px
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/home-mobile-390.png', fullPage: false });
  await page
    .getByRole('heading', { name: 'Bringing brands to life.' })
    .scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'artifacts/qa/services-home-mobile-390.png', fullPage: false });

  await page
    .getByRole('heading', { name: 'Real campaigns. Lasting impressions.' })
    .scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'artifacts/qa/campaigns-home-mobile-390.png', fullPage: false });

  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  const mobileDrawer = page.getByRole('dialog', { name: 'Mobile Navigation' });
  await expect(mobileDrawer).toBeVisible();
  const drawerBox = await mobileDrawer.boundingBox();
  expect(drawerBox?.height ?? 0).toBeGreaterThan(500);
  await expect(mobileDrawer.getByRole('link', { name: 'Contact' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(mobileDrawer).not.toBeVisible();

  // Tablet screenshot
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/home-tablet-768.png', fullPage: false });

  // Desktop screenshots across key pages
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/home-desktop-1440.png', fullPage: false });

  await page
    .getByRole('heading', { name: 'Bringing brands to life.' })
    .scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'artifacts/qa/services-home-desktop-1440.png', fullPage: false });

  await page
    .getByRole('heading', { name: 'Real campaigns. Lasting impressions.' })
    .scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'artifacts/qa/campaigns-home-desktop-1440.png', fullPage: false });

  await page.locator('#industry-ecosystem-heading').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'artifacts/qa/industries-home-desktop-1440.png', fullPage: false });

  await page.locator('#how-we-work-heading').scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.screenshot({ path: 'artifacts/qa/process-home-desktop-1440.png', fullPage: false });

  await page.locator('#founder-editorial-heading').scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'artifacts/qa/founder-home-desktop-1440.png', fullPage: false });

  await page.locator('#faq-section-heading').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'artifacts/qa/faq-home-desktop-1440.png', fullPage: false });

  await page.locator('footer').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'artifacts/qa/footer-home-desktop-1440.png', fullPage: false });

  await page.goto('/services', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/services-desktop-1440.png', fullPage: false });

  await page.goto('/campaigns', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/campaigns-desktop-1440.png', fullPage: false });

  await page.goto('/request-a-quote', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'artifacts/qa/quote-desktop-1440.png', fullPage: false });
});

test('homepage campaign marquee supports controls, play/pause, and has no duplicate accessible links', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'networkidle' });

  const marqueeSection = page.getByRole('region', { name: 'Campaign portfolio showcase' });
  await marqueeSection.scrollIntoViewIfNeeded();

  await expect(
    marqueeSection.getByRole('heading', { name: 'Real campaigns. Lasting impressions.' })
  ).toBeVisible();
  await expect(marqueeSection.getByRole('link', { name: 'Explore All Campaigns' })).toHaveAttribute(
    'href',
    '/campaigns'
  );

  // Verify duplicate marquee track is hidden from assistive tech (33 accessible campaign links + 1 Explore All link = 34)
  const accessibleLinksCount = await marqueeSection.getByRole('link').count();
  expect(accessibleLinksCount).toBe(34);

  // Prev / Next buttons
  await marqueeSection.getByRole('button', { name: 'Next campaigns' }).click();
  await marqueeSection.getByRole('button', { name: 'Previous campaigns' }).click();
});

test('security headers, SEO endpoints, zero broken images, and performance metrics on production build', async ({
  page,
  request,
}) => {
  test.setTimeout(60_000);
  const failedRequests: string[] = [];
  page.on('requestfailed', (req) => failedRequests.push(`${req.url()}: ${req.failure()?.errorText}`));

  const res = await page.goto('/', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(200);

  const headers = res?.headers() ?? {};
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-frame-options']).toBe('DENY');
  expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(headers['content-security-policy']).toContain("default-src 'self'");
  expect(headers['strict-transport-security']).toContain('max-age=');
  expect(headers['x-powered-by']).toBeUndefined();

  // Verify every unique image asset on the page resolves with HTTP 200 and visible images decode cleanly
  const imgSrcs = await page.evaluate(() =>
    Array.from(new Set(Array.from(document.querySelectorAll('img')).map((img) => img.getAttribute('src')).filter(Boolean) as string[]))
  );
  expect(imgSrcs.length).toBeGreaterThan(20);
  for (const src of imgSrcs) {
    const imgRes = await request.get(src);
    expect(imgRes.status(), `Image ${src} should return HTTP 200`).toBe(200);
  }

  const brokenVisibleImages = await page.evaluate(() =>
    Array.from(document.querySelectorAll('img')).filter((img) => {
      const r = img.getBoundingClientRect();
      const inViewport = r.width > 0 && r.right > 0 && r.left < window.innerWidth && r.bottom > 0 && r.top < window.innerHeight;
      return inViewport && (!img.complete || img.naturalWidth === 0);
    }).length
  );
  expect(brokenVisibleImages).toBe(0);

  // Measure navigation timing (TTFB & DOMContentLoaded)
  const navTiming = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    return nav
      ? {
          ttfbMs: Math.round(nav.responseStart - nav.requestStart),
          domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
        }
      : null;
  });
  expect(navTiming).not.toBeNull();
  if (navTiming) {
    expect(navTiming.ttfbMs).toBeLessThan(800);
  }

  // Verify robots.txt and sitemap.xml
  const robotsRes = await request.get('/robots.txt');
  expect(robotsRes.status()).toBe(200);
  const robotsText = await robotsRes.text();
  expect(robotsText).toContain('User-Agent');
  expect(robotsText).toContain('https://shredhruti.com/sitemap.xml');
  expect(robotsText).not.toContain('Disallow: /\n');

  const sitemapRes = await request.get('/sitemap.xml');
  expect(sitemapRes.status()).toBe(200);
  const sitemapXml = await sitemapRes.text();
  expect(sitemapXml).toContain('<urlset');
  expect(sitemapXml).toContain('<loc>https://shredhruti.com</loc>');
  expect(sitemapXml).not.toContain('localhost');
  expect(sitemapXml).not.toContain('example.com');
  expect(sitemapXml).not.toContain('/privacy-policy');
  expect(sitemapXml).not.toContain('/terms-and-conditions');
  expect(sitemapXml).not.toContain('/cookies');

  // Verify noindex utility pages are accessible (200) and emit noindex meta
  for (const noindexRoute of ['/privacy-policy', '/terms-and-conditions', '/cookies']) {
    const r = await request.get(noindexRoute);
    expect(r.status(), `${noindexRoute} should return 200`).toBe(200);
    const html = await r.text();
    expect(html).toContain('noindex');
  }

  expect(failedRequests).toEqual([]);
});

test('cookie consent banner and /cookies preferences page work in real time', async ({ page }) => {
  await page.goto('/cookies', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Cookie policy & consent settings.' })).toBeVisible();

  const banner = page.getByRole('dialog', { name: 'Cookie consent' });
  await expect(banner).toBeVisible();

  // Toggle analytics switch in real time and verify banner hides & status updates
  const analyticsSwitch = page.getByRole('switch', { name: 'Toggle Analytics and Performance Cookies' });
  await analyticsSwitch.click();
  await expect(analyticsSwitch).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByText('All Cookies Accepted')).toBeVisible();
  await expect(banner).toBeHidden();

  // Reset consent in real time and verify banner reappears
  await page.getByRole('button', { name: 'Reset Consent' }).click();
  await expect(banner).toBeVisible();
});
