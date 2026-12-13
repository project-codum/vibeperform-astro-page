# Indexierung der Handwerksseiten

## Geprüfter Build vom 13. Dezember 2026

Beide Sprachfassungen erlauben die Indexierung. Ob eine Suchmaschine eine Seite tatsächlich aufgenommen hat, lässt sich aus dem Build allein nicht ableiten.

| Sprache | URL und Canonical-Pfad | In der Sitemap | Markdown |
| --- | --- | --- | --- |
| Deutsch | `/de/websites-fuer-handwerksbetriebe/` | Ja | `index.md` im selben Verzeichnis |
| Englisch | `/en/websites-for-trade-businesses/` | Ja | `index.md` im selben Verzeichnis |

- In [websiteServiceContent.ts](../src/data/websiteServiceContent.ts) steht `websiteServiceIndexable` auf `true`. [WebsiteServiceDocument](../src/layouts/WebsiteServiceDocument.astro) übergibt die Einstellung an [AgencyDocument](../src/layouts/AgencyDocument.astro). Für beide Seiten entfällt das `noindex`-Tag.
- [Die Header-Regeln](../public/_headers) setzen für diese URLs kein `noindex`. Beide Seiten verweisen per `hreflang` auf die jeweils andere Sprachfassung.
- [Der Generator](../scripts/generate-agent-readable.mjs) erzeugt Sitemap und Markdown separat. Bei Änderungen der Indexierung diese Dateien und die Header gemeinsam mit den Metadaten prüfen.

`npm test` baut beide Seiten und prüft [Metadaten und Sitemap](../tests/service-pages.test.mjs). Die [lokale Worker-Prüfung](architecture-and-operations.md#lokale-entwicklung-und-prüfung) kontrolliert zusätzlich die ausgelieferten HTTP-Header und die Markdown-Antworten.

## Historischer Prüfstand vom 9. September 2026

Am 9. September war `websiteServiceIndexable` noch `false`. Der Entwurf enthielt `noindex, follow` und fehlte in der Sitemap. Vor der Freigabe waren die Meta-Texte und Platzhalter zu prüfen sowie Header und Generator abzugleichen.

Der damalige Review behandelte auch die Länge der Seitentitel, Open Graph, die Twitter-Vorschau und die strukturierten Daten für das Leistungsangebot. Die aktuellen Quellen dafür sind [AgencyDocument](../src/layouts/AgencyDocument.astro) und [agencySchema.ts](../src/lib/agencySchema.ts).
