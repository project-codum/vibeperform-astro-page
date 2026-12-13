import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'parse5';

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
const attr = (node, key) => node.attrs.find((a) => a.name === key)?.value;
const has = (key) => (node) => attr(node, key) !== undefined;
const tag = (name) => (node) => node.tagName === name;
function single(nodes, predicate, label) {
  const matches = nodes.filter(predicate);
  assert.equal(matches.length, 1, label);
  return matches[0];
}

const documents = new Map();
for (const file of readdirSync('dist', { recursive: true })) {
  if (!/^(?:(?:de|en)\/.*)?index\.html$/.test(file)) continue;
  const nodes = [...elements(parse(readFileSync(join('dist', file), 'utf8')))];
  // Redirects have no site shell.
  if (nodes.some((node) => attr(node, 'http-equiv')?.toLowerCase() === 'refresh')) continue;
  documents.set(file, nodes);
}

test('Localized pages use one shell, one canonical, and a working language switch', () => {
  for (const page of [
    'index.html',
    'en/index.html',
    'de/impressum/index.html',
    'de/workshops/index.html',
    'de/fallstudien/wunderwelt-kids/index.html',
  ])
    assert.ok(documents.has(page), page);
  for (const [file, nodes] of documents) {
    const lang = file.startsWith('en/') ? 'en' : 'de';
    assert.equal(attr(single(nodes, tag('html'), file), 'lang'), lang, file);
    for (const name of ['title', 'main', 'vf-home-navigation', 'footer'])
      single(nodes, tag(name), file + ' ' + name);
    single(
      nodes,
      (n) => n.tagName === 'link' && attr(n, 'rel') === 'canonical',
      file + ' canonical',
    );
    const link = single(nodes, has('data-locale-switch'), file + ' switch');
    const target = new URL(attr(link, 'href'), 'https://www.vibeperform.com').pathname;
    assert.ok(target.startsWith(lang === 'en' ? '/de/' : '/en/'), file);
    assert.ok(documents.has(target.slice(1).replace(/\/?$/, '/index.html')), file + ' → ' + target);
  }
});

test('FAQ headings and disclosure controls stay linked after component extraction', () => {
  for (const file of [
    'de/index.html',
    'en/index.html',
    'de/website-erstellen-lassen/index.html',
    'en/website-support/index.html',
    'de/ki-potenzialanalyse/index.html',
    'en/websites-for-trade-businesses/index.html',
  ]) {
    const section = single(
      documents.get(file),
      (n) => attr(n, 'aria-labelledby') === 'faq-title',
      file,
    );
    const nodes = [...elements(section)];
    single(nodes, (n) => n.tagName === 'h2' && attr(n, 'id') === 'faq-title', file);
    const questions = nodes.filter(tag('details'));
    assert.ok(questions.length > 0, file);
    for (const question of questions) {
      const children = [...elements(question)];
      single(children, tag('summary'), file);
      single(children, tag('p'), file);
    }
  }
});

test('Each article has a labelled next step or its own questionnaire', () => {
  for (const [file, nodes] of documents) {
    if (!/^(de|en)\/blog\/[^/]+\/index\.html$/.test(file)) continue;
    const cta = nodes.filter((n) => attr(n, 'aria-labelledby') === 'article-cta-title');
    const questionnaire = nodes.filter(has('data-blog-questionnaire'));
    assert.equal(cta.length + questionnaire.length, 1, file);
    if (cta.length) {
      const heading = single(
        [...elements(cta[0])],
        (n) => n.tagName === 'h2' && attr(n, 'id') === 'article-cta-title',
        file,
      );
      assert.ok(
        heading.childNodes.some((n) => n.value?.trim()),
        file,
      );
    }
  }
});

test('Booking calendars carry localized messages and keep their reservation endpoint', () => {
  for (const file of [
    'de/index.html',
    'en/index.html',
    'de/fallstudien/wunderwelt-kids/index.html',
  ]) {
    const calendar = single(documents.get(file), has('data-booking-calendar'), file);
    assert.equal(attr(calendar, 'lang'), file.slice(0, 2));
    const copy = JSON.parse(attr(calendar, 'data-copy'));
    for (const key of [
      'book',
      'booking',
      'confirmed',
      'retry',
      'taken',
      'failed',
      'empty',
      'unavailable',
    ])
      assert.ok(copy[key]?.trim(), key);
    const form = single([...elements(calendar)], has('data-booking-form'), file);
    assert.equal(attr(form, 'action'), '/api/booking/reservations');
  }
});

test('Trade enquiry templates preserve question order, review fields and confirmation', () => {
  for (const file of [
    'de/websites-fuer-handwerksbetriebe/index.html',
    'en/websites-for-trade-businesses/index.html',
  ]) {
    const templates = documents.get(file).filter(has('data-inquiry-step'));
    assert.deepEqual(
      templates.map((t) => attr(t, 'data-inquiry-step')),
      ['0', '1', '2', '3', '4', 'success'],
    );
    const steps = templates.map((t) => [...elements(t.content)]);
    for (const step of steps) single(step, tag('h3'), file);
    assert.deepEqual(
      steps.slice(0, 3).map((step) => step.filter((n) => attr(n, 'name') === 'answer').length),
      [3, 5, 6],
    );
    single(steps[3], (n) => attr(n, 'name') === 'website', file);
    assert.equal(steps[4].filter(has('data-answer')).length, 4);
    for (const name of ['email', 'message', 'company_website'])
      single(steps[4], (n) => attr(n, 'name') === name, file);
    single(steps[5], has('data-reference'), file);
  }
});
