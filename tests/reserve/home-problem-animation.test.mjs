import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

// Keep selector and keyframe checks independent of CSS formatting.
async function compactStyles(file) {
  return (await readFile(file, 'utf8'))
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replaceAll(';}', '}')
    .replaceAll('@media (', '@media(');
}

test('native homepage animation distinguishes the portrait business profile and respects reduced motion', async () => {
  const source = await readFile(
    path.join(root, 'src/components/home/HomeProblemAnimation.astro'),
    'utf8',
  );
  const styles = await compactStyles(path.join(root, 'src/styles/home-problem-animation.css'));
  assert.match(
    source,
    /<svg\s+class="hp-illustration hp-illustration--website"\s+viewBox="0 0 520 360"/,
  );
  assert.match(source, /hp-presence-card--profile/);
  assert.match(source, /viewBox="0 0 320 460"/);
  assert.match(source, /hp-rating-star--1/);
  assert.match(source, /hp-rating-star--5/);
  assert.match(
    styles,
    /\.hp-presence-loop--animated \.hp-rating-star--5\{animation:hp-presence-star-five 6s/,
  );
  assert.match(styles, /@keyframes hp-presence-star-one/);
  assert.match(styles, /@keyframes hp-presence-star-five/);
  assert.match(
    styles,
    /@keyframes hp-presence-star-five\{0%,64%\{opacity:0[^}]*\}66%\{opacity:1[^}]*\}68%,92%\{opacity:1/s,
  );
  assert.match(
    styles,
    /\.hp-presence-loop--animated \.hp-rating-star\{opacity:1;transform:none;animation:none\}/,
  );
  assert.doesNotMatch(source, /data-presence-toggle|Animation pausieren|Pause animation/);
  assert.match(styles, /hyphens:manual;overflow-wrap:normal/);
  assert.match(styles, /@media\(max-width:700px\).*?grid-template-columns:1fr/s);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(styles, /@keyframes hp-presence-pop-one/);
  assert.match(styles, /animation:hp-presence-pop-one 6s[^;]*infinite/);
  assert.match(
    styles,
    /\.hp-presence-loop--problems \.hp-problem-issues\{animation:hp-presence-issues 8s/,
  );
  assert.match(styles, /@keyframes hp-presence-pop-one\{0%,8%\{opacity:0/);
  assert.match(styles, /@keyframes hp-presence-pop-four\{0%,29%\{opacity:0/);
});
