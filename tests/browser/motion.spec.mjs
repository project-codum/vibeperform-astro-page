import { test, expect } from './site.mjs';

test.use({ contextOptions: { reducedMotion: 'no-preference' } });

for (const locale of ['de', 'en']) {
  test(`/${locale}/ moving Web Check opens by pointer and returns focus on Escape`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(`/${locale}/`);
    const button = page.getByRole('button', { name: 'Web Check', exact: true });
    await expect(button).toBeVisible();

    // The trigger pulses continuously. Hit its visible center without waiting for a static frame.
    const { x, y } = await button.evaluate((element) => {
      element.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      const rect = element.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    });
    if (isMobile) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    const panel = page.locator('#home-web-check');
    await expect(panel).toBeVisible();
    await expect(panel).not.toHaveAttribute('data-morphing');
    const field = page.locator('#web-check-url');
    await expect(field).toBeFocused();
    await field.fill('example.org');
    await page.keyboard.press('Escape');
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();
  });
}

for (const skip of [true, false]) {
  test(`German intro releases the chapter controls after ${skip ? 'skipping' : 'automatic playback'}`, async ({
    page,
  }) => {
    await page.goto('/de/ueber-uns/', { waitUntil: 'domcontentloaded' });
    const intro = page.locator('[data-internet-intro]');
    await expect(intro).toHaveAttribute('data-intro-phase', 'playing');
    if (skip) await intro.getByRole('button', { name: 'Überspringen' }).click();
    await expect(intro).toBeHidden({ timeout: 8000 });
    await expect(page.locator('html')).not.toHaveClass(/about-intro-open/);
    const index = page.locator('[data-story-controls] [data-index]');
    await index.press('ArrowDown');
    await expect(index).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(index).toBeFocused();
  });
}

test('gallery scrolls to the chosen study before opening its preview', async ({ page }) => {
  await page.goto('/de/');
  const stage = page.locator('[data-stage]');
  await expect(page.locator('[data-design-studies]')).toHaveAttribute('data-ready', 'true');
  // The initial card is random. Take keyboard control before the automatic advance.
  await stage.press('Home');
  await stage.press('ArrowRight');
  const link = stage.locator('[data-card][data-index="1"]:not([aria-hidden]) [data-select]');
  await expect(link).toHaveAttribute('aria-current', 'true');
  await expect
    .poll(() =>
      link.evaluate((element) => {
        const card = element.getBoundingClientRect();
        const viewport = element.closest('[data-stage]').getBoundingClientRect();
        return Math.abs(card.x + card.width / 2 - viewport.x - viewport.width / 2);
      }),
    )
    .toBeLessThan(2);
  const target = new URL(await link.getAttribute('href'), page.url()).href;
  await link.click();
  const dialog = page.locator('[data-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-study-frame]')).toHaveAttribute('src', target);
  await page.keyboard.press('Escape');
  await expect(link).toBeFocused();
});
