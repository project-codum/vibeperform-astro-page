import { test, expect } from './site.mjs';

for (const locale of ['de', 'en']) {
  test.describe('/' + locale + '/', () => {
    test.beforeEach(async ({ page }) => {
      await page.goto('/' + locale + '/');
      await expect(page.locator('vf-home-navigation')).toHaveAttribute('data-enhanced', 'true');
    });

    test('keyboard opens services, restores focus and reveals FAQ answers', async ({
      page,
      isMobile,
    }) => {
      const toggle = page.locator('.home-menu-toggle');
      if (isMobile) await toggle.tap();
      const services = page.locator('.home-services-menu summary');
      await services.press('Enter');
      const panel = page.locator('.home-services-menu .home-mega-panel');
      await expect(panel).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(services).toBeFocused();
      if (isMobile) {
        await page.keyboard.press('Escape');
        await expect(toggle).toBeFocused();
        await expect(services).toBeHidden();
      }
      const faq = page.locator('.hp-faq details').first();
      await faq.locator('summary').press('Enter');
      await expect(faq.locator('p')).toBeVisible();
      await expect(faq.locator('p')).toHaveText(/\S/);
    });

    test('design gallery selects a new preview and returns focus on Escape', async ({ page }) => {
      const stage = page.locator('[data-stage]');
      const active = stage.locator('[data-card][data-active=true] [data-select]');
      await expect(active).toBeVisible();
      const first = await active.getAttribute('href');
      await stage.press('ArrowRight');
      await expect(active).not.toHaveAttribute('href', first);
      await active.press('Enter');
      const dialog = page.locator('[data-dialog]');
      await expect(dialog).toBeVisible();
      await expect(dialog.locator('[data-study-frame]')).toHaveAttribute(
        'src',
        new URL(await active.getAttribute('href'), page.url()).href,
      );
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(active).toBeFocused();
    });

    test('headline, actions and section headings fit the viewport even with overflow clipped', async ({
      page,
    }) => {
      await page.evaluate(() => document.fonts.ready);
      for (const selector of [
        'main.home-main',
        '#home-title',
        '.vf-primary',
        '.vf-secondary',
        '.vf-check-bubble',
        '#designstudien h2',
        '#faq-title',
      ]) {
        const element = page.locator(selector);
        await expect(element).toBeVisible();
        const box = await element.boundingBox();
        expect(box.x, selector).toBeGreaterThanOrEqual(-1);
        expect(box.x + box.width, selector).toBeLessThanOrEqual(page.viewportSize().width + 1);
      }
    });
  });
}

for (const path of ['/de/ueber-uns/', '/en/about-us/', '/de/fallstudien/wunderwelt-kids/']) {
  test(path + ' chapter menu supports keyboard selection', async ({ page }) => {
    await page.goto(path);
    const controls = page.locator('[data-story-controls]');
    const index = controls.locator('[data-index]');
    await expect(index).toBeVisible();
    await index.press('ArrowDown');
    await expect(index).toHaveAttribute('aria-expanded', 'true');
    const chapter = controls.locator('[data-choice="1"]');
    await chapter.press('Enter');
    await expect(index).toHaveAttribute('aria-expanded', 'false');
    await expect(chapter).toHaveAttribute('aria-current', 'step');
  });
}

test.describe('booking fallback without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('visible contact link pulses only with motion enabled', async ({ page }) => {
    await page.goto('/de/#kontakt');
    const link = page.locator('[data-booking-fallback]');
    await expect(link).toBeVisible();
    await expect(link).toHaveCSS('animation-name', 'none');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(link).toHaveCSS('animation-name', /hp-contact-pulse/);
  });
});
