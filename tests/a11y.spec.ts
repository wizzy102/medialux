import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { internalPages, publicPages } from './pages';

/** WCAG 2.2 AA (Section 11): axe must report zero violations on every page. */
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const paths = [...publicPages.map((p) => p.path), ...internalPages];

for (const path of paths) {
  test(`no accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).withTags(tags).analyze();
    const summary = results.violations.map(
      (v) =>
        `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`,
    );
    expect(summary, summary.join('\n')).toEqual([]);
  });
}

test('keyboard focus is visible on the first focusable element', async ({ page }) => {
  await page.goto('/styleguide');
  await page.keyboard.press('Tab');
  const outline = await page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return null;
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: s.outlineWidth };
  });
  expect(outline).not.toBeNull();
  expect(outline?.style).toBe('solid');
  expect(outline?.width).toBe('2px');
});
