import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import {
  attr,
  canonical,
  elements,
  hasClass,
  has,
  parseHtml,
  single,
  tag,
  textContent,
} from './helpers/html.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const load = (pathname) =>
  readFile(path.join(dist, pathname.replace(/^\//, ''), 'index.html'), 'utf8');
const pages = [
  {
    route: '/de/websites-fuer-handwerksbetriebe/',
    alternate: '/en/websites-for-trade-businesses/',
    locale: 'de',
    trade: true,
    type: 'Service',
  },
  {
    route: '/en/websites-for-trade-businesses/',
    alternate: '/de/websites-fuer-handwerksbetriebe/',
    locale: 'en',
    trade: true,
    type: 'Service',
  },
  { route: '/de/leistungen/', alternate: '/en/services/', locale: 'de', type: 'CollectionPage' },
  { route: '/en/services/', alternate: '/de/leistungen/', locale: 'en', type: 'CollectionPage' },
  {
    route: '/de/website-erstellen-lassen/',
    alternate: '/en/website-design/',
    locale: 'de',
    type: 'Service',
  },
  {
    route: '/en/website-design/',
    alternate: '/de/website-erstellen-lassen/',
    locale: 'en',
    type: 'Service',
  },
];

for (const page of pages) {
  test(`${page.route}: discoverable service content with valid navigation and contact paths`, async () => {
    const html = await load(page.route);
    assert.match(html, new RegExp(`<html lang="${page.locale}"`));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const nodes = parseHtml(html);
    assert.equal(canonical(nodes, page.route), 'https://www.vibeperform.com' + page.route);
    for (const target of [page.route, page.alternate]) {
      const alternate = single(
        nodes,
        (n) =>
          tag('link')(n) &&
          attr(n, 'rel') === 'alternate' &&
          attr(n, 'hreflang') === target.slice(1, 3),
        target,
      );
      assert.equal(attr(alternate, 'href'), 'https://www.vibeperform.com' + target);
    }
    assert.ok(
      html.includes(`href="${page.alternate}"`),
      'language switch stays on the equivalent page',
    );
    const schemas = nodes
      .filter((n) => tag('script')(n) && attr(n, 'type') === 'application/ld+json')
      .flatMap((node) => JSON.parse(node.childNodes[0].value));
    assert.ok(schemas.some((item) => item['@type'] === page.type));
    assert.ok(schemas.some((item) => item['@type'] === 'BreadcrumbList'));
    assert.ok(
      schemas.every((item) => !item.aggregateRating && !item.offers),
      'no fabricated ratings or price offers',
    );
    assert.match(html, /mailto:contact@vibeperform.com/);
    assert.match(html, /data-booking-calendar/);
    assert.match(html, /<details class="home-services-menu"/);
    assert.doesNotMatch(html, /href="(?:#|javascript:[^"]*)"/);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, 'unique IDs');
    for (const [, target] of html.matchAll(/href="([^" ]+)"/g)) {
      if (!target.startsWith('/') && !target.startsWith('#')) continue;
      const url = new URL(target, `https://www.vibeperform.com${page.route}`);
      if (!url.pathname.endsWith('/')) continue;
      const destination = url.pathname === page.route ? html : await load(url.pathname);
      if (url.hash)
        assert.ok(
          destination.includes(`id="${url.hash.slice(1)}"`),
          `${target} has an existing anchor`,
        );
    }
    const markdown = await readFile(path.join(dist, page.route.slice(1), 'index.md'), 'utf8');
    assert.ok(markdown.length > 1000);
    assert.ok(markdown.includes(`https://www.vibeperform.com${page.route}`));
    const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
    assert.ok(sitemap.includes(`<loc>https://www.vibeperform.com${page.route}</loc>`));
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    if (page.trade) {
      const service = single(nodes, has('data-website-service'), page.route);
      assert.equal(attr(service, 'data-inquiry-endpoint'), '/api/website-inquiries');
    }
  });
}

for (const page of pages.filter((p) => p.type === 'Service')) {
  test(page.route + ' offers relevant FAQ and a direct path to the right contact', async () => {
    const nodes = parseHtml(await load(page.route));
    const faq = single(nodes, (n) => attr(n, 'aria-labelledby') === 'faq-title', page.route);
    const questions = [...elements(faq)].filter(tag('summary')).map(textContent);
    const expected = page.trade
      ? { de: 'Kann unsere bestehende Webseite bleiben?', en: 'Can we keep our existing website?' }
      : {
          de: 'Können Sie unsere bestehende Webseite überarbeiten?',
          en: 'Can you redesign our existing website?',
        };
    assert.ok(
      questions.some((question) => question.startsWith(expected[page.locale])),
      page.route,
    );
    const hero = single(nodes, (n) => attr(n, 'aria-labelledby') === 'home-title', page.route);
    const primary = single(
      [...elements(hero)],
      (n) => tag('a')(n) && hasClass('hp-button')(n),
      page.route,
    );
    assert.equal(attr(primary, 'href'), page.trade ? '#anfrage' : '#kontakt');
    if (!page.trade) {
      const main = single(nodes, tag('main'), page.route);
      const trade = pages.find((candidate) => candidate.locale === page.locale && candidate.trade);
      assert.ok([...elements(main)].some((n) => tag('a')(n) && attr(n, 'href') === trade.route));
      if (page.locale === 'de') assert.match(textContent(main), /Ein Projekt von VibePerform/);
    }
  });
}
