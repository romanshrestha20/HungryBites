import { test, expect } from '@playwright/test';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

test('pre-launch storefront remains usable without WebGL', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value(this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        if (type.startsWith('webgl')) throw new Error('Unexpected WebGL initialization in P2');
        return Reflect.apply(getContext, this, [type, ...args]);
      },
    });
  });
  await page.goto('/');
  const hero = page.locator('#top').getByAltText(/Steamed Nepali momos/i);
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Join the waitlist' }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore menu' })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test('a failed hero photo leaves the menu and waitlist actions available', async ({ page }) => {
  await page.route('**/images/storefront/momo-*.webp', (route) => route.abort());
  await page.goto('/');
  const hero = page.locator('#top');
  await expect(hero.getByText('Photo unavailable')).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Join the waitlist' })).toBeVisible();
  await hero.getByRole('link', { name: 'Explore menu' }).click();
  await expect(page).toHaveURL(/#menu$/);
});
