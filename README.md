# VibePerform Website

Quellcode der deutschen und englischen Website von [VibePerform](https://www.vibeperform.com/). Astro erzeugt statische Seiten und responsive Bilder. Der Cloudflare Worker liefert HTML und Markdown aus, nimmt Anfragen an und verbindet den Buchungskalender mit Google Calendar.

## Lokal starten

Node 24 gemäß `.nvmrc` verwenden. Der erste Build erzeugt auch die Markdown-Seiten und die Sitemap.

```sh
npm ci
npm test
npm run dev
```

Astro zeigt die lokale URL im Terminal an. `/` liefert die deutsche Startseite mit `/de/` als kanonischer URL. Die englische Website beginnt unter `/en/`. `npm run preview` zeigt den letzten statischen Build aus `dist/`. Beide Astro-Server liefern die Oberfläche ohne die Worker-Endpunkte.

## Wo ändere ich was?

| Aufgabe | Einstieg |
| --- | --- |
| Route anlegen oder zuordnen | [Astro-Seiten](src/pages/) und [Layouts](src/layouts/) |
| Gemeinsamen HTML-Rahmen, Navigation und Footer ändern | [SiteDocument](src/layouts/SiteDocument.astro) und [site](src/components/site/) |
| Startseitenabschnitte anordnen | [HomePage](src/components/home/HomePage.astro), [Inhalte](src/data/) |
| Überschriften, FAQ und Seitenpfade anpassen | [shared](src/components/shared/) |
| Leistungen oder Handwerkerseite ändern | [services](src/components/services/), [WebsiteServiceDocument](src/layouts/WebsiteServiceDocument.astro) |
| Workshop oder Potenzialanalyse bearbeiten | [workshops](src/components/workshops/) |
| Buchung, Web Check oder mehrstufige Anfrage ändern | [contact](src/components/contact/), [Browserlogik](src/scripts/), [Worker](worker/) |
| Blog, Bilder, Fragebogen und nächste Schritte bearbeiten | [BlogPostLayout](src/layouts/BlogPostLayout.astro) und [knowledge](src/components/knowledge/) |
| Über uns, Audioguide und Fallstudien ändern | [about](src/components/about/), [stories](src/components/stories/), [Illustrationen](src/components/visuals/) |
| Metadaten oder Sprachen pflegen | [siteMetadata](src/lib/siteMetadata.ts), [agencySchema](src/lib/agencySchema.ts), [LanguageLinks](src/components/site/LanguageLinks.astro) |
| Farben, Abstände und Bewegung ändern | [global.css](src/styles/global.css), [home-page.css](src/styles/home-page.css) und [Bereichsstile](src/styles/home/) |
| Messung prüfen | [analytics](src/components/analytics/). Umami ist eingebunden. Consentmanager, Google Analytics und Clarity bleiben deaktiviert. |

`SiteDocument` enthält den gemeinsamen Seitenrahmen. Die aufrufenden Layouts setzen die Metadaten über den Slot `head` und geben die URL zum Sprachwechsel mit. Die Fallstudie steuert das Scrollen selbst. Die eigenständige 404-Seite, Weiterleitungen und statischen Designstudien haben einen eigenen Aufbau. Frühere Bausteine wie `NavBar` liegen in [legacy](src/components/legacy/).

## Inhalte und Funktionen

- Übersetzungen liegen in [src/data](src/data/). Für die Startseite sind insbesondere `homeIntroContent.ts` und `homePageContent.ts` relevant. Die Texte für Terminbuchung und Web Check liegen in `bookingContent.ts` und `webCheckContent.ts`.
- [TradeInquirySteps](src/components/contact/TradeInquirySteps.astro) definiert die Formularfelder. [websiteInquiry.ts](src/scripts/websiteInquiry.ts) setzt den aktuellen Schritt ein, erhält die Antworten beim Zurückgehen und prüft die Bestätigung des Workers. Die serverseitige Prüfung liegt in [website-inquiries.js](worker/website-inquiries.js).
- `npm run generate:agent` aktualisiert die generierten Dateien unter `public/` einschließlich Markdown, `llms.txt`, `llms-full.txt`, `robots.txt` und Sitemap. Änderungen gehören in die Quelldaten oder den [Generator](scripts/generate-agent-readable.mjs).
- `npm run preview:worker` startet den lokalen Worker nach dem Build. Für die Endpunkte sind die passenden lokalen Bindings und eine lokale Datenbank erforderlich. Für Tests ohne externe Zustellung die Testdaten und simulierten Schnittstellen unter [tests](tests/) verwenden.

## Vor einem Pull Request

```sh
npm run format:check
npm run check:types
npm test
npm run test:reserve
npx playwright install --only-shell chromium
npm run test:browser
```

- `npm run format` formatiert den Quellcode mit Prettier.
- `npm test` baut die Website und prüft das erzeugte HTML, Markdown und die Worker-Logik. Die [Routenliste](tests/helpers/routes.mjs) legt Sprachziele und Seiten mit Kalender unabhängig vom generierten HTML fest.
- `npm run test:reserve` prüft separat die derzeit inaktiven Komponenten für Clarity, die alte Projektgalerie und die frühere Startseitenanimation.
- `npm run test:browser` startet die Astro-Vorschau auf `127.0.0.1:4397` und prüft den letzten Build in Chromium mit Desktop- und Smartphone-Ansicht. Nach Änderungen zuerst `npm test` ausführen. Chromium einmal nach der Installation und erneut nach Playwright-Updates installieren.

Die [Formulartests](tests/browser/forms.spec.mjs) prüfen die übermittelten Antwort-IDs in beiden Sprachen. Die [Tests mit aktiven Animationen](tests/browser/motion.spec.mjs) prüfen den bewegten Web-Check-Button, das Ende und Überspringen des Intros sowie die Auswahl in der Designgalerie.

Der [PR-Workflow](.github/workflows/test.yml) führt alle drei Testsuiten aus. Die [Browsertests](tests/browser) simulieren API-Antworten und blockieren externe Verbindungen. Es werden keine Termine gebucht oder Nachrichten verschickt. Bei Änderungen an Animationen und Layout die Darstellung zusätzlich auf echten Geräten prüfen.

## Betrieb und Veröffentlichung

Ein Merge nach `master` löst den produktiven Cloudflare-Workflow einschließlich D1-Migrationen aus. [Architektur und Betrieb](docs/architecture-and-operations.md) beschreibt Zuständigkeiten, lokale Konfiguration, Freigaben und Rollback. Die privaten Vorschauen unter `.local-preview/`, lokale Zugangsdaten und interne Betriebsunterlagen gehören nicht in eine externe Codeübergabe.

### Technische Hinweise

- [cloudflare.yml](.github/workflows/cloudflare.yml) verwendet `CLOUDFLARE_API_TOKEN` und `CLOUDFLARE_ACCOUNT_ID` als GitHub Secrets. Die Produktionsrouten stehen in [wrangler.jsonc](wrangler.jsonc). Das Token benötigt Zugriff auf Worker, D1, Kontoeinstellungen und Routen der vorgesehenen Zone. Vor manuellen Arbeiten das Zielkonto mit `npx wrangler whoami` prüfen.
- `npm run verify:live -- https://www.vibeperform.com` prüft die veröffentlichten Dateien, Weiterleitungen, Markdown-Auslieferung, Sitemap und Fehlerseiten. Für den lokalen Worker `npm run preview:worker` starten und in einem zweiten Terminal `npm run verify:live -- http://127.0.0.1:8787` ausführen. Die Prüfung erwartet dann lokale Weiterleitungsziele. Die statische Astro-Vorschau enthält keine Weiterleitungslogik des Workers.
- Die Website liefert [robots.txt](public/robots.txt) aus. Automatische Ergänzungen von Cloudflare würden den Inhalt verändern. Die Potenzialanalyse steht in der generierten Sitemap. Für Änderungen an der Indexierung Seitendaten, Sitemap und Markdown gemeinsam prüfen.
- Beim Wechsel des DNS-Anbieters MX-Einträge und Google-Verifizierung erhalten. Für einen Rückfall auf GitHub Pages die dortige Version und die bisherigen DNS-Einträge prüfen. Dieser Weg deckt die statischen Seiten ab. Formulare und Buchungen brauchen weiterhin ein Backend. Ein Worker-Rollback setzt keine D1-Migrationen zurück.
