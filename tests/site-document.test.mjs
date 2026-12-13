import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import {
  attr,
  canonical,
  elements,
  has,
  parseHtml,
  single,
  tag,
  textContent,
} from './helpers/html.mjs';
import { languageTargets } from './helpers/routes.mjs';
import { websiteInquiryContent } from '../src/data/websiteInquiryContent.ts';

const documents = new Map();
for (const file of readdirSync('dist', { recursive: true })) {
  if (!/^(?:(?:de|en)\/.*)?index\.html$/.test(file)) continue;
  const nodes = parseHtml(readFileSync(join('dist', file), 'utf8'));
  // Redirects have no site shell.
  if (nodes.some((node) => attr(node, 'http-equiv')?.toLowerCase() === 'refresh')) continue;
  documents.set(file, nodes);
}

test('Localized pages use one shell, one canonical, and a working language switch', () => {
  for (const route of languageTargets.keys())
    assert.ok(documents.has(route.slice(1) + 'index.html'), route);
  for (const [file, nodes] of documents) {
    const lang = file.startsWith('en/') ? 'en' : 'de';
    assert.equal(attr(single(nodes, tag('html'), file), 'lang'), lang, file);
    for (const name of ['title', 'main', 'vf-home-navigation', 'footer'])
      single(nodes, tag(name), file + ' ' + name);
    const route = '/' + file.replace(/index\.html$/, '');
    const canonicalPath = route === '/' ? '/de/' : route.replace(/\/v2\/$/, '/');
    assert.equal(canonical(nodes, file), 'https://www.vibeperform.com' + canonicalPath, file);
    const link = single(nodes, has('data-locale-switch'), file + ' switch');
    const target = attr(link, 'href');
    assert.ok(languageTargets.has(route), 'Missing language target for ' + route);
    assert.equal(target, languageTargets.get(route), file);
    assert.ok(documents.has(target.slice(1) + 'index.html'), file + ' → ' + target);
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
      for (const name of ['summary', 'p']) {
        const node = single(children, tag(name), file);
        assert.match(textContent(node), /[\p{L}\p{N}]/u, file + ' empty FAQ ' + name);
      }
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
    const expected = websiteInquiryContent[file.slice(0, 2)].steps;
    for (const [index, step] of steps.slice(0, 3).entries()) {
      const labels = step
        .filter(tag('label'))
        .filter((label) => [...elements(label)].some((n) => attr(n, 'name') === 'answer'));
      assert.deepEqual(
        labels.map((label) => {
          const input = single(
            [...elements(label)],
            (n) => tag('input')(n) && attr(n, 'name') === 'answer',
            file,
          );
          assert.equal(attr(input, 'type'), 'radio');
          return [attr(input, 'value'), textContent(label)];
        }),
        expected[index].options.map(({ id, label }) => [id, label]),
        file + ' step ' + index,
      );
    }
    single(steps[3], (n) => attr(n, 'name') === 'website', file);
    assert.equal(steps[4].filter(has('data-answer')).length, 4);
    for (const name of ['email', 'message', 'company_website'])
      single(steps[4], (n) => attr(n, 'name') === name, file);
    single(steps[5], has('data-reference'), file);
  }
});
