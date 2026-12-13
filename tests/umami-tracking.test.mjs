import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import vm from 'node:vm';
import { attr, elements, has, parseHtml, single, tag } from './helpers/html.mjs';

test('all content HTML pages have one Umami tracker in head and no active CMP, Google or Clarity', async () => {
  async function walk(dir) {
    let paths = [];
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir);
      if (entry.isDirectory()) paths.push(...(await walk(path)));
      else if (entry.name.endsWith('.html')) paths.push(path);
    }
    return paths;
  }
  for (const path of await walk(new URL('../dist/', import.meta.url))) {
    const html = await readFile(path, 'utf8');
    if (path.pathname.endsWith('/404.html') || /http-equiv="refresh"/i.test(html)) continue;
    // HTML parsers synthesize omitted head tags. Require the tags in the actual response.
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
    assert.ok(head, String(path));
    const nodes = parseHtml(html);
    const scripts = [...elements(single(nodes, tag('head'), String(path)))].filter(
      (n) => tag('script')(n) && attr(n, 'src') === 'https://cloud.umami.is/script.js',
    );
    assert.doesNotMatch(
      head,
      /cdn\.consentmanager|d\.delivery\.consentmanager|googletagmanager\.com|www\.clarity\.ms/,
    );
    if (
      path.pathname.endsWith('/de/fallstudien/hms-loistl/index.html') ||
      path.pathname.includes('/studien/hero-kmu/') ||
      path.pathname.endsWith('/demos/malerbetrieb/index.html')
    ) {
      // Standalone examples and local reference previews do not track visitors.
      assert.match(
        head,
        path.pathname.includes('/studien/hero-kmu/')
          ? /name="robots" content="noindex(?:,\s*nofollow)?"/
          : /name="robots" content="noindex,nofollow"/,
      );
      assert.equal(scripts.length, 0, String(path));
      continue;
    }
    assert.equal(scripts.length, 1, String(path));
    const [script] = scripts;
    assert.ok(has('defer')(script));
    assert.equal(attr(script, 'data-website-id'), 'f4d32a51-9990-49dc-8daf-388a72a62b74');
    assert.equal(attr(script, 'data-before-send'), '__vibeperformUmamiBeforeSend');
    for (const key of ['data-exclude-search', 'data-exclude-hash'])
      assert.equal(attr(script, key), 'true', String(path));
  }
});
test('the shipped Umami hook strips sensitive referrers without reading form fields', async () => {
  const html = await readFile(new URL('../dist/de/index.html', import.meta.url), 'utf8');
  const inline = single(
    parseHtml(html),
    (n) =>
      tag('script')(n) &&
      n.childNodes.some((c) => c.value?.includes('__vibeperformUmamiBeforeSend')),
    'analytics hook',
  );
  const context = {
    window: {},
    URL,
    get document() {
      assert.fail('tracking must not access the form DOM');
    },
  };
  vm.runInNewContext(inline.childNodes[0].value, context);
  const beforeSend = context.window.__vibeperformUmamiBeforeSend;
  for (const [referrer, expected] of [
    [
      'https://example.org/contact?email=private-marker@example.org#private-marker',
      'https://example.org/contact',
    ],
    ['invalid private-marker', ''],
    ['', ''],
  ]) {
    const event = beforeSend('event', { name: 'contact_start', url: '/de/', referrer });
    const outgoing = JSON.stringify(event);
    assert.doesNotMatch(outgoing, /private-marker/);
    assert.deepEqual(JSON.parse(outgoing), {
      name: 'contact_start',
      url: '/de/',
      referrer: expected,
    });
  }
});
