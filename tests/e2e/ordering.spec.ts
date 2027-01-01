import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const wcag = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test('pre-launch page shows the exact menu and keeps order controls inactive', async ({ page }) => {
  const errors: Error[] = [];
  page.on('pageerror', (error) => errors.push(error));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Big flavours. Kathmandu soul.' })).toBeVisible();
  await expect(page.getByText('Opening soon in Helsinki').first()).toBeVisible();
  await page.getByRole('link', { name: 'Explore menu' }).click();
  await expect(page).toHaveURL(/#menu$/);
  const menu = page.getByRole('region', { name: 'A taste of Kathmandu' });
  const items = menu.getByRole('list', { name: 'Menu items' });
  await expect(items.getByRole('listitem')).toHaveCount(13);
  await menu.getByRole('button', { name: 'Sweet & Pantry', exact: true }).click();
  await expect(items.getByRole('listitem')).toHaveCount(2);
  await expect(menu.getByRole('heading', { name: 'Yomari (2 pcs.)' })).toBeVisible();
  await expect(items.getByRole('listitem').filter({ hasText: 'Yomari (2 pcs.)' }).getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await menu.getByRole('button', { name: 'All', exact: true }).click();
  await expect(menu.getByRole('heading', { name: 'Yomari (2 pcs.)' })).toBeVisible();
  await menu.getByRole('button', { name: 'Vegetarian', exact: true }).click();
  await expect(items.getByRole('listitem')).toHaveCount(2);
  await expect(items).toContainText('Veg. Momo');
  await expect(items).toContainText('Veg. Fried Rice');
  await expect(menu.getByRole('heading', { name: 'Veg. Momo' })).toBeVisible();
  await menu.getByRole('button', { name: 'All', exact: true }).click();
  await expect(items.getByRole('listitem')).toHaveCount(13);
  for (const [name, price] of [
    ['Chicken Momo', '€7.00'], ['Veg. Momo', '€6.00'], ['Veg. Fried Rice', '€6.00'], ['Chicken Choila', '€7.00'],
    ['Soyabean Choila', '€6.00'], ['Alu Sadeko', '€4.00'], ['Wai Wai Sadeko', '€1.50'], ['Chatpate', '€4.50'],
    ['Panipuri', '€4.00'], ['White Laphing', '€2.50'], ['Samosa (1 pc.)', '€1.00'], ['Yomari (2 pcs.)', '€3.00'], ['Chilly Oil', '€4.00'],
  ]) await expect(items.getByRole('listitem').filter({ hasText: name }).getByText(price, { exact: true })).toBeVisible();
  await expect(items.getByRole('listitem').filter({ hasText: 'Chatpate' })).toContainText('Dry / Wet');
  await page.getByRole('button', { name: 'Street Crunch', exact: true }).click();
  await expect(items.getByRole('listitem')).toHaveCount(4);
  await page.getByRole('button', { name: /Chatpate Street Crunch/ }).click();
  await expect(menu.getByText('Options: Dry or Wet')).toBeVisible();
  await expect(page.getByRole('button', { name: /Add to Bag/i })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Bag/ })).toHaveCount(0);
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('four street favourites lead to the menu and use only mapped photography', async ({ page }) => {
  await page.goto('/');
  const signatures = page.getByRole('region', { name: 'Street favourites' });
  const menu = page.getByRole('region', { name: 'A taste of Kathmandu' });
  await expect(signatures.getByRole('listitem')).toHaveCount(4);
  await expect(signatures.getByAltText(/Steamed Nepali momos/i)).toBeVisible();
  await expect(signatures.getByText('Photo unavailable')).toHaveCount(3);
  await menu.getByRole('button', { name: 'Street Crunch', exact: true }).click();
  await expect(menu.getByRole('heading', { name: 'Chatpate' })).toBeVisible();
  await signatures.getByRole('link', { name: 'Explore dish' }).first().click();
  await expect(page).toHaveURL(/#menu-item-chicken-momo$/);
  await expect(menu.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(menu.getByRole('heading', { name: 'Chicken Momo' })).toBeVisible();
  await expect(menu.getByRole('listitem').filter({ hasText: 'Chicken Momo' }).getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await signatures.getByRole('link', { name: 'Explore dish' }).nth(2).click();
  await expect(menu.getByRole('heading', { name: 'Chatpate' })).toBeVisible();
  await expect(page.getByText('Options: Dry or Wet')).toBeVisible();
});

test('waitlist validates locally and clearly reports the unconfigured prototype', async ({ page }) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (!request.url().startsWith('http://127.0.0.1:')) externalRequests.push(request.url());
  });
  await page.goto('/#waitlist');
  const input = page.getByRole('textbox', { name: 'Email address' });
  await input.fill('not-an-email');
  await page.getByRole('button', { name: 'Join the waitlist' }).click();
  await expect(input).toBeFocused();
  expect(await input.evaluate((element: HTMLInputElement) => element.validity.valid)).toBe(false);
  await input.fill('visitor@example.test');
  await page.getByRole('button', { name: 'Join the waitlist' }).click();
  await expect(page.getByRole('status')).toContainText('Prototype only. No email was saved or sent');
  await expect(input).toHaveValue('');
  expect(await page.evaluate(() => localStorage.getItem('hungry-bites-waitlist'))).toBeNull();
  expect(externalRequests).toEqual([]);
});

test('icon theme toggle follows system until overridden and persists the selection', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const light = page.getByRole('button', { name: 'Use light theme' });
  const dark = page.getByRole('button', { name: 'Use dark theme' });
  await expect(page.getByRole('group', { name: 'Colour theme' }).getByRole('button')).toHaveCount(2);
  await expect(page.getByRole('combobox', { name: 'Colour theme' })).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('data-theme-choice', 'system');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await light.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await dark.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('hungry-bites-theme'))).toBe('dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(dark).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme-choice', 'dark');
});

test('FAQ, prototypes and light theme pass accessibility checks with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Big flavours. Kathmandu soul.' })).toBeVisible();
  await page.locator('#faq summary').first().focus();
  await page.keyboard.press('Enter');
  expect(await page.locator('#faq summary').first().evaluate((summary) => (summary.parentElement as HTMLDetailsElement).open)).toBe(true);
  const results = await new AxeBuilder({ page }).withTags(wcag).analyze();
  expect(results.violations).toEqual([]);
  await page.getByRole('button', { name: 'Use dark theme' }).click();
  await expect.poll(() => page.evaluate(() => document.getAnimations().every((animation) => animation.playState === 'finished'))).toBe(true);
  const darkResults = await new AxeBuilder({ page }).withTags(wcag).analyze();
  expect(darkResults.violations).toEqual([]);
});

test('the legacy saved bag remains untouched while ordering is hidden', async ({ page }) => {
  const savedBag = { version: 1, lines: [{ productId: 'fried-rice', variant: null, quantity: 2, price: 1 }] };
  await page.addInitScript((value) => localStorage.setItem('hungry-bites-cart', JSON.stringify(value)), savedBag);
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Bag/ })).toHaveCount(0);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('hungry-bites-cart') ?? 'null'))).toEqual(savedBag);
});

test('the mobile waitlist dock stays clear of focused form controls and FAQ', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const dock = page.getByRole('complementary', { name: 'Join the waitlist' });
  await expect(dock).toBeVisible();
  const heroAdjacentTitle = await page.locator('#signature-title').boundingBox();
  const initialDock = await dock.boundingBox();
  expect(heroAdjacentTitle!.y + heroAdjacentTitle!.height).toBeLessThanOrEqual(initialDock!.y);
  await page.goto('/#faq');
  const summary = page.locator('#faq summary').last();
  await summary.focus();
  await page.keyboard.press('Enter');
  const summaryRect = await summary.boundingBox();
  const dockRect = await dock.boundingBox();
  expect(summaryRect!.y + summaryRect!.height).toBeLessThan(dockRect!.y);
  const input = page.getByRole('textbox', { name: 'Email address' });
  await input.focus();
  await expect(dock).toHaveCSS('opacity', '0');
  await input.blur();
  await expect(dock).toHaveCSS('opacity', '1');
});

for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
  test(`pre-launch layout fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });
}
