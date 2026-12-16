import { expect, test } from '@playwright/test';
import { internalPages, publicPages } from './pages';

const SITE = 'https://medialux.ca';

for (const page of publicPages) {
  test.describe(`public page ${page.path}`, () => {
    test('loads without console errors', async ({ page: p }) => {
      const errors: string[] = [];
      p.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
      p.on('pageerror', (err) => errors.push(err.message));
      const res = await p.goto(page.path);
      expect(res?.status()).toBe(200);
      expect(errors).toEqual([]);
    });

    test('declares its language and both hreflang alternates', async ({ page: p }) => {
      await p.goto(page.path);
      await expect(p.locator('html')).toHaveAttribute('lang', page.lang);
      const fr = page.lang === 'fr-CA' ? page.path : page.alternate;
      const en = page.lang === 'en-CA' ? page.path : page.alternate;
      await expect(p.locator('link[rel="alternate"][hreflang="fr-CA"]')).toHaveAttribute(
        'href',
        SITE + fr,
      );
      await expect(p.locator('link[rel="alternate"][hreflang="en-CA"]')).toHaveAttribute(
        'href',
        SITE + en,
      );
      await expect(p.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
        'href',
        SITE + fr,
      );
      await expect(p.locator('link[rel="canonical"]')).toHaveAttribute('href', SITE + page.path);
    });

    test('has a title, a description and a favicon', async ({ page: p }) => {
      await p.goto(page.path);
      await expect(p).toHaveTitle(/\S/);
      await expect(p.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      const icon = await p.locator('link[rel="icon"]').getAttribute('href');
      expect(icon).toBeTruthy();
      expect((await p.request.get(icon!)).status()).toBe(200);
    });

    test('has exactly one h1', async ({ page: p }) => {
      await p.goto(page.path);
      await expect(p.locator('h1')).toHaveCount(1);
    });

    test('loads the self-hosted fonts and nothing from Google Fonts', async ({ page: p }) => {
      const external: string[] = [];
      p.on('request', (req) => {
        const url = new URL(req.url());
        if (url.hostname !== 'localhost') external.push(req.url());
      });
      await p.goto(page.path);
      await p.evaluate(() => document.fonts.ready);
      const loaded = await p.evaluate(() =>
        [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
      );
      expect(loaded).toContain('Archivo');
      expect(loaded).toContain('IBM Plex Sans');
      expect(external).toEqual([]);
    });

    test('does not scroll sideways', async ({ page: p }) => {
      await p.goto(page.path);
      const overflow = await p.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  });
}

for (const path of internalPages) {
  test(`internal page ${path} is hidden from search engines`, async ({ page: p, request }) => {
    await p.goto(path);
    await expect(p.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(p.locator('link[rel="alternate"]')).toHaveCount(0);
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).not.toContain(path);
  });
}

test('sitemap lists every public page with its language alternates', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  for (const page of publicPages) {
    expect(sitemap).toContain(`<loc>${SITE}${page.path}</loc>`);
  }
  expect(sitemap).toContain('hreflang="fr-CA"');
  expect(sitemap).toContain('hreflang="en-CA"');
});
