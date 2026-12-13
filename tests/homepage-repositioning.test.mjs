import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { attr, elements, hasClass, parseHtml, single, tag, textContent } from './helpers/html.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

test('root provides the same German main content as /de/ without redirecting', async () => {
  const main = async (file) =>
    textContent(
      single(parseHtml(await readFile(path.join(dist, file), 'utf8')), tag('main'), file),
    );
  assert.equal(await main('index.html'), await main('de/index.html'));
});

for (const language of ['de', 'en']) {
  const route = language + '/index.html';
  const html = await readFile(path.join(dist, route), 'utf8');
  const nodes = parseHtml(html);

  test(`${route} presents the localized introduction and a sandboxed web check`, () => {
    const title = single(nodes, tag('h1'), route);
    assert.match(
      textContent(title),
      language === 'de' ? /Online-Auftritt/ : /In professional hands\./,
    );
    const bubble = single(nodes, hasClass('vf-check-bubble'), route);
    assert.equal(attr(bubble, 'aria-expanded'), 'false');
    const preview = single(nodes, hasClass('vf-check-preview'), route);
    const frame = single([...elements(preview)], tag('iframe'), route);
    assert.equal(attr(frame, 'sandbox'), '');
    assert.equal(attr(frame, 'referrerpolicy'), 'no-referrer');
    if (language === 'en') assert.match(html, /we show them to your next customers\./);
    assert.match(
      html,
      language === 'de' ? /Wir glauben, Spitzenmarketing/ : /We believe great marketing/,
    );
    assert.match(
      html,
      language === 'de' ? /Unternehmensprofile bei Google und Bing/ : /AI to speed up tasks/,
    );
    assert.match(html, /has-scroll-reveals/);
  });

  test(`${route} offers direct contact and design studies with valid internal links`, async () => {
    const actions = single(nodes, hasClass('vf-actions'), route);
    const links = [...elements(actions)].filter(tag('a'));
    assert.deepEqual(
      links.map((n) => attr(n, 'href')),
      [`/${language}/#kontakt`, '#designstudien'],
    );
    assert.match(
      textContent(links[1]),
      language === 'de' ? /Unsere Arbeit ansehen/ : /See our work/,
    );
    for (const id of ['leistungen', 'leitgedanke', 'kontakt']) assert(html.includes(`id="${id}"`));
    for (const [, id] of html.matchAll(/href="#([^" ]+)"/g))
      assert(html.includes(`id="${id}"`), `Anchor ${id} exists`);
    for (const [, href] of html.matchAll(/href="(\/(?:de|en)\/[^"#?]*)"/g))
      await access(path.join(dist, href.slice(1), 'index.html'));
    assert.match(html, /mailto:contact@vibeperform.com/);
    assert.match(html, /data-booking-calendar/);
    assert.match(
      html,
      language === 'de'
        ? /href="\/de\/google-unternehmensprofil\/"/
        : /href="\/en\/google-business-profile\/"/,
    );
  });
  if (language === 'de')
    test(`${route} explains the free consultation and introduces the agency`, () => {
      const contact = html.match(/<section[^>]*id="kontakt"[\s\S]*?<\/section>/)?.[0];
      assert.ok(contact);
      assert.match(contact, /Im Gespräch bekommst du von mir\s*<strong>kostenlos<\/strong>:/);
      assert.match(
        contact,
        /<li>Statuscheck der Webseite<\/li>\s*<li>Benotung des Online-Auftritts<\/li>\s*<li>Feedback für Verbesserungen<\/li>/,
      );
      assert.doesNotMatch(contact, /hp-contact-price|Lieber eine E-Mail schreiben/);
      assert.match(contact, /Noch nicht überzeugt\?/);
      assert.match(
        contact,
        /href="\/de\/fallstudien\/wunderwelt-kids\/"[^>]*>Kundenprojekt ansehen/,
      );
      assert.match(contact, /href="\/de\/ueber-uns\/"[^>]*>VibePerform kennenlernen/);
      assert.doesNotMatch(contact, /Wir schauen auf Gestaltung/);
    });

  test(`${route} excludes retired campaigns and demo components`, async () => {
    assert.doesNotMatch(html, /class="vf-portrait-bubble"/);
    assert.doesNotMatch(html, /class="vf-audience"/);
    assert.doesNotMatch(
      html,
      /Kein KI-Theater|Von der Werkbank|Was Sie von uns nicht bekommen|No AI theatre|From the workshop floor|home-promise-workshop-ai|home-offer-document/,
    );
    assert.doesNotMatch(
      html,
      /UNSERE LEISTUNGEN|UNSERE VISION|SO ARBEITEN WIR ZUSAMMEN|VOR DEM ERSTEN GESPRÄCH|DER NÄCHSTE SCHRITT|OUR SERVICES|OUR VISION|WORKING TOGETHER|BEFORE WE TALK|THE NEXT STEP/,
    );
    assert.doesNotMatch(
      html,
      /Stockfotos von Gebäuden außerhalb der Zielgruppe|Stock photos of buildings outside the target market/,
    );
    assert.doesNotMatch(html, /class="hp-presence-toggle"|data-presence-toggle/);
    assert.doesNotMatch(html, /data-scroll-reveal|hp-cycle/);
    assert.doesNotMatch(
      html,
      /id="zusammenarbeit"|hp-process-title-line|href="[^" ]*#zusammenarbeit"/,
    );
    assert.doesNotMatch(
      html,
      /Ihr Betrieb leistet gute Arbeit\. Online sollte man das genauso erkennen|Your business does good work/,
    );
    assert.doesNotMatch(html, /<video\b/i);
    assert.doesNotMatch(html, /id="anfrage-demo"|data-enquiry-demo|data-original-maler/);
  });

  test(`${route} shows the search service and a single example with a contact path`, () => {
    const services = html.match(/<section class="hp-section hp-services"[\s\S]*?<\/section>/)?.[0];
    assert.ok(services);
    assert.doesNotMatch(
      services,
      /services-title|hp-service-row|website-build|website-care|hp-presence-loop|Dein Google-Unternehmensprofil|Your Google Business Profile/,
    );
    assert.match(
      services,
      language === 'de'
        ? /Damit Kunden und KI dich finden\./
        : /Help customers find and understand your business\./,
    );
    assert.doesNotMatch(services, /hp-seo-track|hp-seo-term|Technical SEO|Generative Engine/);
    assert.match(
      services,
      language === 'de'
        ? /href="\/de\/suchmaschinenoptimierung\/"/
        : /href="\/en\/search-engine-optimisation\/"/,
    );
    const situations = html.match(/<section[^>]*id="situationen"[\s\S]*?<\/section>/)?.[0];
    assert.ok(situations);
    assert.equal((situations.match(/<article class="solution"/g) || []).length, 1);
    assert.equal((situations.match(/href="#kontakt"/g) || []).length, 1);
    assert.match(situations, /class="website-build"/);
    assert.doesNotMatch(situations, /story-pair|video-showcase|<video\b/);
    const faq = html.match(/<section class="hp-section hp-faq"[\s\S]*?<\/section>/)?.[0];
    assert.equal((faq.match(/<details\b/g) || []).length, 4);
  });
}
test('homepage machine-readable content reflects websites and profiles', async () => {
  const markdown = await readFile(path.join(dist, 'de/index.md'), 'utf8');
  assert.match(
    markdown,
    /^Summary: Wir erstellen und betreuen Webseiten und Unternehmensprofile\./m,
  );
  assert.match(markdown, /^## Designstudien nach Branche$/m);
  assert.match(markdown, /^## Kontakt$/m);
  const english = await readFile(path.join(dist, 'en/index.md'), 'utf8');
  assert.match(english, /^Summary: We create and maintain websites and business profiles\./m);
  assert.match(english, /^## Contact$/m);
  assert.doesNotMatch(markdown, /Du setzt Projekte um, wir zeigen sie deinen nächsten Kunden\./);
  assert.doesNotMatch(markdown, /HMS Loistl|hms-loistl\.de/);
  assert.doesNotMatch(markdown, /Mehrfamilienhäuser|Stockfotos/);
  assert.doesNotMatch(
    markdown,
    /Keine Zeit für Pflege|Der erste Eindruck zählt|Ein klarer Weg\. Ein fester Ansprechpartner/,
  );
  assert.match(markdown, /Damit Kunden und KI dich finden\./);
  assert.doesNotMatch(
    markdown,
    /Deine neue Webseite|Dein Google-Unternehmensprofil|Die laufende Betreuung/,
  );
  assert.doesNotMatch(
    markdown,
    /Proposal Assistant|Angebotsassistent|Compliance inklusive|\bundefined\b/,
  );
  const html = await readFile(path.join(dist, 'de/index.html'), 'utf8');
  const data = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
  );
  assert.match(
    data.find((x) => x['@type'] === 'Organization').description,
    /Websites und Unternehmensprofile/,
  );
});

test('the guiding principle replaces the repeated care section in both languages', async () => {
  for (const locale of ['de', 'en']) {
    const html = await readFile(path.join(dist, locale, 'index.html'), 'utf8');
    const section = html.match(/<section[^>]*id="leitgedanke"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section);
    assert.equal((section.match(/<article>/g) || []).length, 0);
    assert.doesNotMatch(section, /<a |<button|data-scroll-reveal|data-presence-animation/);
    assert.doesNotMatch(section, /Unsere Vision|Our vision/);
    assert.match(
      section,
      locale === 'de' ? /Instagram, TikTok und YouTube/ : /precise copy that guides your customers/,
    );
    assert.doesNotMatch(section, /hp-purpose-pillars|Unser Leitgedanke|Our guiding principle/);
    assert.doesNotMatch(html, /hp-evolution|#weiterentwicklung/);
    assert.match(
      html,
      locale === 'de' ? /href="\/de\/website-betreuung\/"/ : /href="\/en\/website-support\/"/,
    );
  }
  const markdown = await readFile(path.join(dist, 'de/index.md'), 'utf8');
  assert.match(markdown, /Spitzenmarketing[\s\S]*Qualitätsniveau großer Marken/);
  assert.doesNotMatch(markdown, /Eine Webseite, die immer aktuell bleibt|Unsere Vision/);
});

test('English collaboration steps link to the conversation', async () => {
  const homepage = await readFile(path.join(dist, 'en/index.html'), 'utf8');
  const section = homepage.match(/<section[^>]*id="home-next"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.match(section, /aria-labelledby="collaboration-title"/);
  assert.match(section, /href="#kontakt"/);
  assert.equal((section.match(/<article>/g) || []).length, 3);
  assert.doesNotMatch(section, /hp-presence-loop--problems/);
});
test('service heroes avoid repetitive kickers', async () => {
  for (const route of ['de/website-betreuung/index.html', 'en/website-support/index.html']) {
    const html = await readFile(path.join(dist, route), 'utf8');
    const hero = html.match(/<section class="sv-hero sn-hero[^"]*"[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero);
    assert.doesNotMatch(hero, /class="sv-kicker"/);
  }
  const redesign = await readFile(path.join(dist, 'de/website-ueberarbeiten/index.html'), 'utf8');
  assert.doesNotMatch(
    redesign.match(/<section class="sv-hero sn-hero[^"]*"[\s\S]*?<\/section>/)?.[0],
    /class="sv-kicker"/,
  );
  const seo = await readFile(path.join(dist, 'de/suchmaschinenoptimierung/index.html'), 'utf8');
  assert.match(seo, /Ihre Kunden suchen\./);
  assert.doesNotMatch(seo, /<p class="sv-kicker">Suchmaschinenoptimierung/);
});

test('only the English homepage shows the workflow and uses anonymous examples', async () => {
  for (const locale of ['de', 'en']) {
    const html = await readFile(path.join(dist, locale, 'index.html'), 'utf8');
    const workflow = html.match(/<section[^>]*id="home-next"[\s\S]*?<\/section>/)?.[0];
    if (locale === 'en') {
      assert.ok(workflow);
      assert.doesNotMatch(
        html,
        /class="hcs-story"|page-tree|Präziser erster Eindruck|A clearer first impression/,
      );
      assert.doesNotMatch(workflow, /input-email|rasen-(?:vorher|nachher)|hms[- ]loistl/i);
      const steps = workflow.match(/<article>[\s\S]*?<\/article>/g);
      assert.match(steps[1], /safe-mock/);
      assert.doesNotMatch(steps[1], /published-pair/);
      assert.match(steps[2], /safe-mock/);
      for (const label of ['We make suggestions', 'You share your input', 'We create'])
        assert.ok(workflow.includes(label));
      assert.match(workflow, /You decide whether the new content goes online/);
      assert.doesNotMatch(workflow, /Vorher|Nachher|Du gibst Input/);
    } else {
      assert.equal(workflow, undefined);
    }
  }
});
test('homepage sections and actions appear in reading order in both languages', async () => {
  for (const locale of ['de', 'en']) {
    const html = await readFile(path.join(dist, locale, 'index.html'), 'utf8');
    const flow = [
      'top',
      'home-title',
      'designstudien',
      'leitgedanke',
      'situationen',
      'projekt-sichtbar',
      'leistungen',
      'faq-title',
    ];
    for (let i = 1; i < flow.length; i++)
      assert.ok(
        html.indexOf(`id="${flow[i]}"`) > html.indexOf(`id="${flow[i - 1]}"`),
        `Expected ${flow[i]} after ${flow[i - 1]}`,
      );
    assert.ok(html.indexOf('id="leitgedanke"') < html.indexOf('id="leistungen"'));
    const services = html.match(/<section[^>]*id="leistungen"[\s\S]*?<\/section>/)[0];
    assert.doesNotMatch(services, /hp-service-card|hp-service-grid|hp-seo-banner/);
    assert.match(services, /search-visual/);
    const hero = html.match(/<div[^>]*id="home-intro"[\s\S]*?<\/section>/)?.[0];
    assert.ok(hero.indexOf('vf-actions') < hero.indexOf('vf-intro'));
  }
});

test('built homepages no longer show or link to the HMS Loistl showcase', async () => {
  for (const locale of ['de', 'en']) {
    const html = await readFile(new URL(`../dist/${locale}/index.html`, import.meta.url), 'utf8');
    assert.doesNotMatch(
      html,
      /projekt-hms-loistl|data-case-study|data-hcs-dialog|hms-loistl\.de|\/de\/fallstudien\/hms-loistl\//,
    );
  }
});
