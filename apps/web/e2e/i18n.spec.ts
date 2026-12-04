import { LOCALE_COOKIE } from '@travel/config/constants';
import { expect, test } from '@playwright/test';

test.describe('language (ADR-002)', () => {
  test('Malayalam home links to the English version and back', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ml');

    await page.getByRole('link', { name: /ഇംഗ്ലീഷിൽ വായിക്കുക.*English/ }).click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('link', { name: /Read this page in Malayalam.*മലയാളം/ }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'ml');
    // The head script records the choice and cleans `?lang=ml` from the address bar.
    await expect(page).toHaveURL(/\/$/);
  });

  test('choosing English is remembered on the next Malayalam page view', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /ഇംഗ്ലീഷിൽ വായിക്കുക.*English/ }).click();
    await expect(page).toHaveURL(/\/en\/$/);

    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('switching back to Malayalam sticks even without the click handler', async ({
    page,
    context,
    baseURL,
  }) => {
    await context.addCookies([{ name: LOCALE_COOKIE, value: 'en', url: baseURL ?? '' }]);
    await page.goto('/?lang=ml');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ml');
    await page.goto('/');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ml');
  });

  test('pages declare their language alternates', async ({ page }) => {
    await page.goto('/en/');
    const hreflang = (lang: string) =>
      page.locator(`link[rel="alternate"][hreflang="${lang}"]`).getAttribute('href');
    expect(new URL((await hreflang('ml')) ?? '').pathname).toBe('/');
    expect(new URL((await hreflang('en')) ?? '').pathname).toBe('/en/');
    expect(new URL((await hreflang('x-default')) ?? '').pathname).toBe('/');
  });

  test('the language toggle is a 44px tap target', async ({ page }) => {
    await page.goto('/');
    const box = await page.getByRole('link', { name: /ഇംഗ്ലീഷിൽ വായിക്കുക.*English/ }).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  });
});

test.describe('fonts', () => {
  test('Malayalam text renders in the self-hosted Malayalam font', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const loaded = await page.evaluate(() =>
      [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
    );
    expect(loaded.some((family) => family.includes('Noto Sans Malayalam'))).toBe(true);
  });

  test('Malayalam pages use taller line height than English pages', async ({ page }) => {
    const lineHeightRatio = async () =>
      page
        .locator('main p')
        .first()
        .evaluate((el) => {
          const style = getComputedStyle(el);
          return parseFloat(style.lineHeight) / parseFloat(style.fontSize);
        });
    await page.goto('/?lang=ml');
    const ml = await lineHeightRatio();
    await page.goto('/en/');
    const en = await lineHeightRatio();
    expect(ml).toBeGreaterThanOrEqual(1.7);
    expect(en).toBeLessThan(ml);
  });
});
