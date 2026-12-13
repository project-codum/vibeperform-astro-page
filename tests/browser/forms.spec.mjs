import { test, expect, email, mockSubmissions } from './site.mjs';

const tradeRoutes = {
  de: '/de/websites-fuer-handwerksbetriebe/',
  en: '/en/websites-for-trade-businesses/',
};

// Exercise every ID through its visible label. This table is independent of the UI data.
const tradeChoices = [
  {
    projectType: 'new',
    businessType: 'property-maintenance',
    priority: 'services',
    de: ['Eine neue Webseite', 'Hausmeisterservice', 'Leistungen klar erklären'],
    en: ['A new website', 'Property maintenance', 'Explain services clearly'],
  },
  {
    projectType: 'improve',
    businessType: 'joinery',
    priority: 'portfolio',
    de: ['Bestehende Webseite verbessern', 'Schreinerei', 'Eigene Arbeiten sichtbar machen'],
    en: ['Improve an existing website', 'Joinery or cabinetmaking', 'Show finished work clearly'],
  },
  {
    projectType: 'unsure',
    businessType: 'carpentry',
    priority: 'enquiries',
    de: ['Noch nicht sicher', 'Zimmerei', 'Passendere Projektanfragen'],
    en: ['Not sure yet', 'Carpentry or timber construction', 'Better-fit project enquiries'],
  },
  {
    projectType: 'new',
    businessType: 'construction',
    priority: 'hiring',
    de: ['Eine neue Webseite', 'Bauunternehmen', 'Mitarbeiter gewinnen'],
    en: ['A new website', 'Building contractor', 'Attract new team members'],
  },
  {
    projectType: 'improve',
    businessType: 'other',
    priority: 'appearance',
    de: [
      'Bestehende Webseite verbessern',
      'Anderer Handwerksbetrieb',
      'Den Auftritt modernisieren',
    ],
    en: ['Improve an existing website', 'Another trade business', 'Modernise our website'],
  },
  {
    projectType: 'unsure',
    businessType: 'joinery',
    priority: 'unsure',
    de: ['Noch nicht sicher', 'Schreinerei', 'Noch nicht sicher'],
    en: ['Not sure yet', 'Joinery or cabinetmaking', 'Not sure yet'],
  },
];

for (const locale of ['de', 'en']) {
  test.describe(locale, () => {
    test('web check validates the URL and retries a rate-limited request once', async ({
      page,
    }) => {
      const requests = await mockSubmissions(
        page,
        '/api/web-check-requests',
        ({ requestId }, attempt) =>
          attempt === 1 ? { status: 429, json: {} } : { json: { ok: true, reference: requestId } },
      );
      await page.goto('/' + locale + '/');
      await page.locator('.vf-check-bubble').click();
      const url = page.locator('#web-check-url');
      await url.fill('invalid address');
      await page.locator('.vf-check-url button').click();
      await expect(url).toHaveAttribute('aria-invalid', 'true');
      await url.fill('example.org');
      await page.locator('.vf-check-url button').click();
      const form = page.locator('.vf-check-contact');
      await form.locator('input[type=email]').fill(email);
      const submit = form.locator('button');
      await submit.click();
      const status = form.locator('.vf-check-confirmation');
      await expect(status).toHaveText(await status.getAttribute('data-limited'));
      await expect(form).not.toHaveAttribute('data-submitted');
      await submit.click();
      await expect(form).toHaveAttribute('data-submitted', '');
      await expect(page.locator('[data-web-check-handoff]')).toBeVisible();
      expect(requests[0]).toMatchObject({ locale, email, website: 'https://example.org/' });
      expect(requests).toEqual([requests[0], requests[0]]);
    });

    test('booking checks an unconfirmed reservation before showing success', async ({ page }) => {
      const start = '2030-01-21T11:00:00.000Z';
      await page.route('/api/booking/slots', (route) =>
        route.fulfill({ json: { timeZone: 'Europe/Berlin', duration: 45, slots: [start] } }),
      );
      const requests = await mockSubmissions(page, '/api/booking/reservations', (_, attempt) =>
        attempt === 1
          ? { status: 503, json: { error: 'booking_unconfirmed' } }
          : { json: { ok: true } },
      );
      await page.goto('/' + locale + '/#kontakt');
      await page.locator('[data-booking-days] button').click();
      await page.locator('[data-booking-slots] button').click();
      await page.locator('[data-booking-form] input[name=email]').fill(email);
      const submit = page.locator('[data-booking-submit]');
      await expect(submit).toHaveText(locale === 'de' ? 'Termin buchen' : 'Book appointment');
      await submit.click();
      await expect(submit).toHaveText(locale === 'de' ? 'Buchung prüfen' : 'Check booking');
      const success = page.locator('[data-booking-success]');
      await expect(success).toBeHidden();
      await submit.click();
      await expect(success).toBeVisible();
      await expect(success).toBeFocused();
      expect(requests[0]).toMatchObject({ locale, email, start });
      expect(requests).toEqual([requests[0], requests[0]]);
    });

    for (const choice of tradeChoices) {
      test(`trade enquiry sends the correct IDs for ${choice.priority}`, async ({ page }) => {
        const submissions = await mockSubmissions(
          page,
          '/api/website-inquiries',
          ({ requestId }) => ({ json: { status: 'accepted', requestId } }),
        );
        await page.goto(tradeRoutes[locale] + '#anfrage');
        const next = page.locator('#next');
        const labels = choice[locale];
        for (const label of labels) {
          await page.locator('#question .choice').getByText(label, { exact: true }).click();
          await next.click();
        }
        await next.click();
        await page.locator('.review-answers summary').click();
        await expect(page.locator('[data-answer]')).toHaveText([...labels, /\S+/]);
        await page.locator('#email').fill(email);
        await next.click();
        await expect(page.locator('#new-inquiry')).toBeVisible();
        const { projectType, businessType, priority } = choice;
        expect(submissions).toEqual([
          expect.objectContaining({ projectType, businessType, priority, locale, email }),
        ]);
      });
    }

    test('trade enquiry keeps answers, sends edits and clears the next enquiry', async ({
      page,
    }) => {
      const requests = await mockSubmissions(
        page,
        '/api/website-inquiries',
        ({ requestId }, attempt) =>
          attempt === 1 ? { status: 429, json: {} } : { json: { status: 'accepted', requestId } },
      );
      const otherTrade = 'Test <Firma> & Co.';
      const message = 'Neue Seite <Test> & Bilder';
      await page.goto(tradeRoutes[locale] + '#anfrage');
      const next = page.locator('#next');
      const choice = (id) => page.locator(`#question .choice:has(input[value="${id}"])`);
      await next.click();
      await expect(page.locator('#form-error')).toBeVisible();
      await choice('new').click();
      await next.click();
      await page.locator('#back').click();
      await expect(choice('new').locator('input')).toBeChecked();
      await next.click();
      await choice('other').click();
      await page.locator('#other').fill(otherTrade);
      await next.click();
      await choice('services').click();
      await next.click();
      await page.locator('#website').fill('example.org');
      await next.click();
      await page.locator('#email').fill(email);
      await page.locator('#note').fill(message);
      await page.locator('.review-answers summary').click();
      await expect(page.locator('[data-answer="1"]')).toContainText(otherTrade);
      await page.locator('[data-edit="3"]').click();
      await expect(page.locator('#website')).toHaveValue('example.org');
      const website = 'example.org/new';
      await page.locator('#website').fill(website);
      await next.click();
      await expect(page.locator('#note')).toHaveValue(message);
      await expect(page.locator('[data-answer="3"]')).toHaveText(website);
      await next.click();
      await expect(page.locator('#form-error')).toBeVisible();
      await expect(page.locator('#email')).toHaveValue(email);
      await next.click();
      await expect(page.locator('#new-inquiry')).toBeVisible();
      expect(requests).toHaveLength(2);
      expect(requests[1]).toEqual(requests[0]);
      expect(requests[0]).toMatchObject({
        locale,
        email,
        message,
        projectType: 'new',
        businessType: 'other',
        otherTrade,
        priority: 'services',
        website,
      });
      await expect(page.locator('[data-reference]')).toHaveText(requests[0].requestId);
      await page.locator('#new-inquiry').click();
      await expect(choice('new')).toBeVisible();
      await expect(page.locator('#question input:checked')).toHaveCount(0);
    });
  });
}

test('published blog questionnaire sends selected values and displays the returned reference', async ({
  page,
}) => {
  const requests = await mockSubmissions(page, '/api/blog-inquiries', ({ requestId }) => ({
    json: { ok: true, reference: requestId },
  }));
  await page.clock.install();
  await page.goto('/de/blog/php2shell-sicherheitsluecke-webseite/');
  const answers = { updateFrequency: 'weekly', contentOwner: 'team', updateObstacle: 'time' };
  for (const [key, value] of Object.entries(answers)) {
    const choice = page.locator(`[data-bq-choice][data-name="${key}"][data-value="${value}"]`);
    await choice.click();
    // Move past the questionnaire's double-tap guard without sleeping in CI.
    await page.clock.fastForward(450);
  }
  await page.locator('[data-bq-form] [name=email]').fill(email);
  await page.locator('[data-bq-next]').click();
  await expect(page.locator('[data-bq-result]')).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0]).toMatchObject({ email, ...answers });
  await expect(page.locator('[data-bq-result]')).toContainText(requests[0].requestId);
});
