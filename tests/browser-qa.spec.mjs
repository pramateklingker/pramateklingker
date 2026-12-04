import { test, expect } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4321';
const routes = ['/', '/en', '/services/konsultasi-perizinan-lingkungan', '/en/services/environmental-consulting-licensing'];

async function tabUntilFocused(page, selector, maxTabs = 40) {
  const target = page.locator(selector).first();
  for (let index = 0; index < maxTabs; index += 1) {
    await page.keyboard.press('Tab');
    if (await target.evaluate((element) => element === document.activeElement)) return;
  }
  throw new Error(`Could not reach ${selector} with keyboard Tab`);
}

test('homepage and service routes do not overflow at common responsive widths', async ({ page }) => {
  for (const route of routes) {
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${baseURL}${route}`);
      const dimensions = await page.evaluate(() => ({ clientWidth: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth }));
      expect(dimensions.scrollWidth, `${route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.clientWidth + 1);
    }
  }
});

test('skip link is the first keyboard stop and becomes visible', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${baseURL}/`);
  await page.keyboard.press('Tab');
  const skipLink = page.locator('.skip-link');
  await expect(skipLink).toBeFocused();
  const top = await skipLink.evaluate((element) => element.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(0);
});

test('mobile navigation opens with Enter and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseURL}/`);
  const menu = page.locator('.mobile-menu');
  const summary = menu.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('open', '');
  await expect(menu.locator('nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await expect(summary).toBeFocused();
});

test('keyboard focus is visible on the primary CTA and service cards', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${baseURL}/`);
  await tabUntilFocused(page, '.cta-section .button-link');
  const ctaStyle = await page.locator('.cta-section .button-link').evaluate((element) => ({ outlineColor: getComputedStyle(element).outlineColor, outlineStyle: getComputedStyle(element).outlineStyle }));
  expect(ctaStyle.outlineStyle).toBe('solid');
  expect(ctaStyle.outlineColor).toBe('rgb(255, 255, 255)');
  await page.goto(`${baseURL}/`);
  await tabUntilFocused(page, '.service-card__link');
  const cardLinkStyle = await page.locator('.service-card__link').first().evaluate((element) => ({ outlineColor: getComputedStyle(element).outlineColor, outlineStyle: getComputedStyle(element).outlineStyle }));
  expect(cardLinkStyle.outlineStyle).toBe('solid');
  expect(cardLinkStyle.outlineColor).toBe('rgb(142, 21, 35)');
});

test('prefers-contrast more increases keyboard focus outline width', async ({ page }) => {
  await page.emulateMedia({ contrast: 'more' });
  await page.goto(`${baseURL}/`);
  await tabUntilFocused(page, '.cta-section .button-link');
  const outlineWidth = await page.locator('.cta-section .button-link').evaluate((element) => getComputedStyle(element).outlineWidth);
  expect(outlineWidth).toBe('4px');
});

test('forced-colors uses a system focus color even on inverse CTA surfaces', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto(`${baseURL}/`);
  await tabUntilFocused(page, '.cta-section .button-link');
  const outline = await page.locator('.cta-section .button-link').evaluate((element) => { const style = getComputedStyle(element); return { color: style.outlineColor, style: style.outlineStyle }; });
  expect(outline.style).toBe('solid');
  expect(outline.color).not.toBe('rgb(255, 255, 255)');
});
