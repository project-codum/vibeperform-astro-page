// Independent expectations for the built site. A missing widget or translation must not
// remove the affected page from the test set.
const bookingPairs = [
  ['/de/', '/en/'],
  ['/de/blog/', '/en/blog/'],
  ['/de/blog/ki-agenten-geschaeftsnutzen-roi/', '/en/blog/ai-agents-business-roi/'],
  [
    '/de/blog/ki-denkfaehigkeit-wettbewerbsvorteil/',
    '/en/blog/ai-reasoning-competitive-advantage/',
  ],
  [
    '/de/blog/ki-erfolg-muenchner-mittelstand-4-phasen/',
    '/en/blog/ai-success-munich-smes-4-phase-guide/',
  ],
  ['/de/google-unternehmensprofil/', '/en/google-business-profile/'],
  ['/de/ki-potenzialanalyse/', '/en/ai-potential-analysis/'],
  ['/de/ki-strategie/', '/en/ai-strategy/'],
  ['/de/leistungen/', '/en/services/'],
  ['/de/suchmaschinenoptimierung/', '/en/search-engine-optimisation/'],
  ['/de/texte-grafiken/', '/en/copy-graphics/'],
  ['/de/ueber-uns/', '/en/about-us/'],
  ['/de/website-betreuung/', '/en/website-support/'],
  ['/de/website-erstellen-lassen/', '/en/website-design/'],
  ['/de/website-erstellen-lassen/v2/', '/en/website-design/v2/'],
  ['/de/website-ueberarbeiten/', '/en/website-redesign/'],
  ['/de/websites-fuer-handwerksbetriebe/', '/en/websites-for-trade-businesses/'],
  ['/de/workshop/explore-workshop/', '/en/workshop/explore-workshop/'],
  ['/de/workshops/', '/en/workshops/'],
];
const caseStudy = '/de/fallstudien/wunderwelt-kids/';
export const bookingRoutes = ['/', caseStudy, ...bookingPairs.flat()];

const translated = [
  ...bookingPairs,
  ['/de/impressum/', '/en/legal-notice/'],
  ['/de/datenschutz/', '/en/privacy/'],
  [
    '/de/blog/ki-readiness-wertsteigerung-datenbasis/',
    '/en/blog/ai-readiness-company-value-data-foundation/',
  ],
  [
    '/de/blog/google-unternehmensprofil-website-abgleichen/',
    '/en/blog/google-business-profile-website-consistency/',
  ],
  [
    '/de/blog/handwerker-website-inhalte-checkliste/',
    '/en/blog/trade-business-website-content-checklist/',
  ],
  [
    '/de/blog/website-betreuung-umfang-checkliste/',
    '/en/blog/ongoing-website-support-scope-checklist/',
  ],
];
export const languageTargets = new Map([
  ...translated.flatMap(([de, en]) => [
    [de, en],
    [en, de],
  ]),
  ['/', '/en/'],
  [caseStudy, '/en/'],
  ['/de/blog/beste-loesung-neue-webseite/', '/en/blog/'],
  ['/de/blog/php2shell-sicherheitsluecke-webseite/', '/en/blog/'],
]);
