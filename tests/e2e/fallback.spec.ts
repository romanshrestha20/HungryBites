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

test('Lenis and ScrollTrigger initialize at mobile and desktop widths with static reduced-motion fallback', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/');
    const root = page.locator('html');
    await expect(root).toHaveAttribute('data-motion-ready', 'true');
    await expect.poll(() => root.evaluate((element) => element.classList.contains('lenis'))).toBe(true);
    await page.mouse.move(width / 2, 400);
    await page.mouse.wheel(0, 550);
    await expect.poll(() => root.evaluate((element) => element.classList.contains('lenis-smooth'))).toBe(true);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(450);
  }

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-motion-ready', 'true');
  await expect.poll(() => page.locator('html').evaluate((element) => element.classList.contains('lenis'))).toBe(false);
  await expect(page.getByRole('heading', { name: 'Big flavours. Kathmandu soul.' })).toBeVisible();
});

test('Lenis handles a touch swipe in a mobile Chromium context', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  });
  try {
    const page = await context.newPage();
    await page.goto('http://127.0.0.1:4173/');
    await expect(page.locator('html')).toHaveAttribute('data-motion-ready', 'true');
    const cdp = await context.newCDPSession(page);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 760 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 190, y: 260 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(300);
  } finally {
    await context.close();
  }
});
