import assert from 'node:assert/strict';
import { parse } from 'parse5';

export function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}
export const attr = (node, key) => node.attrs.find((a) => a.name === key)?.value;
export const has = (key) => (node) => attr(node, key) !== undefined;
export const tag = (name) => (node) => node.tagName === name;
export function single(nodes, predicate, label) {
  const matches = nodes.filter(predicate);
  assert.equal(matches.length, 1, label);
  return matches[0];
}

export const parseHtml = (html) => [...elements(parse(html))];
export const hasClass = (name) => (node) => attr(node, 'class')?.split(/\s+/).includes(name);
export function textContent(node) {
  return rawText(node).replace(/\s+/g, ' ').trim();
}
function rawText(node) {
  if (node.nodeName === '#text') return node.value;
  if (
    node.tagName &&
    (has('hidden')(node) ||
      attr(node, 'aria-hidden') === 'true' ||
      tag('script')(node) ||
      tag('style')(node))
  )
    return '';
  return (node.childNodes ?? []).map(rawText).join('');
}
export function canonical(nodes, file) {
  return attr(
    single(nodes, (n) => tag('link')(n) && attr(n, 'rel') === 'canonical', file + ' canonical'),
    'href',
  );
}
