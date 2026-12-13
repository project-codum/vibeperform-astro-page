import { test as base, expect } from '@playwright/test';

export { expect };
export const email = 'browser-test@example.org';

// Page-level mocks take precedence. Never forward a submission or load a real tracker.
export const test = base.extend({
  page: async ({ page, context, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await context.route('**/*', (route) => {
      const request = route.request();
      const url = new URL(request.url());
      if (
        url.origin === baseURL &&
        url.pathname === '/api/booking/slots' &&
        request.method() === 'GET'
      )
        return route.fulfill({ json: { timeZone: 'Europe/Berlin', duration: 45, slots: [] } });
      if (url.origin === baseURL && !url.pathname.startsWith('/api/') && request.method() === 'GET')
        return route.continue();
      if (url.href === 'https://cloud.umami.is/script.js' && request.method() === 'GET')
        return route.fulfill({ contentType: 'application/javascript', body: '' });
      if (url.href === 'https://example.org/' && request.resourceType() === 'document')
        return route.fulfill({ contentType: 'text/html', body: '<title>Preview</title>' });
      errors.push(request.method() + ' ' + url.origin + url.pathname);
      return route.abort();
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});

export async function mockSubmissions(page, path, reply) {
  const submissions = [];
  await page.route(path, (route) => {
    const request = route.request();
    expect(request.method()).toBe('POST');
    const body = request.postDataJSON();
    expect(body.requestId).toMatch(/^[a-f0-9-]{36}$/i);
    submissions.push(body);
    return route.fulfill(reply(body, submissions.length));
  });
  return submissions;
}
