import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { attr, elements, has, parseHtml, single, tag } from './helpers/html.mjs';
import { bookingRoutes } from './helpers/routes.mjs';
import { bookingContent } from '../src/data/bookingContent.ts';

test('every page offering booking has an auto-open calendar and localized messages', () => {
  for (const route of bookingRoutes) {
    const locale = route.startsWith('/en/') ? 'en' : 'de';
    const html = readFileSync(new URL('../dist' + route + 'index.html', import.meta.url), 'utf8');
    const widget = single(parseHtml(html), has('data-booking-calendar'), route);
    assert.equal(attr(widget, 'lang'), locale, route);
    assert.equal(attr(widget, 'data-auto-open'), 'true', route);
    const copy = JSON.parse(attr(widget, 'data-copy'));
    assert.deepEqual(copy, bookingContent[locale], route);
    for (const [key, value] of Object.entries(copy)) assert.ok(value.trim(), route + ' ' + key);
    const nodes = [...elements(widget)];
    const find = (name) => single(nodes, has('data-booking-' + name), route + ' ' + name);
    const form = find('form');
    assert.equal(form.tagName, 'form');
    assert.equal(attr(form, 'action'), '/api/booking/reservations', route);
    assert.equal(attr(form, 'method'), 'post', route);
    for (const key of ['days', 'slots', 'email-field']) find(key);
    assert.ok(has('hidden')(find('details')), route);
    const submit = find('submit');
    assert.ok(has('hidden')(submit) && has('disabled')(submit), route);
    assert.equal(attr(find('fallback'), 'href'), 'mailto:contact@vibeperform.com', route);
    assert.ok(
      !nodes.some(
        (n) =>
          tag('iframe')(n) ||
          tag('select')(n) ||
          attr(n, 'name') === 'name' ||
          attr(n, 'autocomplete') === 'name',
      ),
      route,
    );
    const email = single(nodes, (n) => attr(n, 'name') === 'email', route);
    assert.equal(attr(email, 'autocomplete'), 'email', route);
    const text = nodes.flatMap((n) =>
      n.childNodes.filter((child) => child.nodeName === '#text').map((child) => child.value.trim()),
    );
    assert.ok(
      text.includes(locale === 'de' ? 'Wann passt es dir?' : 'What time works for you?'),
      route,
    );
    assert.ok(text.includes(locale === 'de' ? 'Termin finden' : 'Find a time'), route);
    assert.doesNotMatch(
      text.join(' '),
      /Wir laden die freien Termine|Loading available times/,
      route,
    );
    assert.ok(!nodes.some((n) => attr(n, 'href')?.includes('calendar.google.com')), route);
  }
});
