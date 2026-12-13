// German copy is the key; English is the corresponding customer-facing text.
// One translation source is shared by server-rendered content and interactive states.
export const websiteServiceRoutes = {
  de: '/de/websites-fuer-handwerksbetriebe/',
  en: '/en/websites-for-trade-businesses/',
} as const;
// Search indexing remains separately controlled; update headers and discovery together when approved.
export const websiteServiceIndexable = true;
export const websiteServiceMeta = {
  de: {
    title: 'Webseiten für Handwerksbetriebe | VibePerform',
    description:
      'Webseiten für Ihre Wunschaufträge und Ihr Einsatzgebiet. Mit klaren Leistungen, echten Arbeitsbeispielen und passenden Kontaktwegen. Kostenlosen Webseiten-Check anfragen.',
  },
  en: {
    title: 'Websites for trade businesses | VibePerform',
    description:
      'Websites for the projects you want and the areas you serve. Clear services, real work examples and useful enquiry details. Request your free website review.',
  },
} as const;
const englishWebsiteCopy: Record<string, string> = {
  'Das Paket': 'The package',
  'So arbeiten wir': 'How we work',
  'Monatliche Betreuung': 'Monthly care',
  'Zum Inhalt': 'Skip to content',
  'Kostenloser Check': 'Free review',
  'Für Handwerksbetriebe, die gezielt wachsen wollen':
    'For trade businesses focused on steady growth',
  'Die richtigen Aufträge.': 'The right projects.',
  'Die passenden Mitarbeiter.': 'The right people.',
  'Ohne Website-Stress für Sie.': 'We handle the website. You focus on your trade.',
  'Eine Website, die Ihre Arbeit zeigt, passende Anfragen vorbereitet und Bewerbern den Einstieg leicht macht. Wir übernehmen Texte, Gestaltung und monatliche Verbesserungen.':
    'A website that showcases your work, helps customers send useful enquiries and makes it easy to apply. We handle the copy, design and monthly improvements.',
  'Kostenlosen Website-Check anfragen': 'Request a free website review',
  'Unverbindlich · in 1–2 Minuten angefragt · keine Vorbereitung nötig':
    'No obligation · takes 1–2 minutes · no preparation needed',
  'Das ist im Paket': 'What is included',
  'Handwerk. Mit Charakter.': 'Craftsmanship. With character.',
  'Leistungen   ·   Projekte': 'Services   ·   Projects',
  'Räume, die': 'Spaces that',
  'zu Ihnen passen.': 'feel like you.',
  'Individuelle Einbaumöbel und Innenausbau für Ihr Zuhause.':
    'Bespoke fitted furniture and interiors for your home.',
  'So beginnt Ihr Projekt': 'How your project starts',
  'KI-generiertes Beispiel eines Innenausbaus mit maßgefertigten Eichenmöbeln':
    'AI-generated example of an interior with bespoke oak furniture',
  Einbaumöbel: 'Fitted furniture',
  Innenausbau: 'Interior joinery',
  Maßanfertigung: 'Bespoke work',
  'Was haben Sie vor?': 'What do you have in mind?',
  'Beispielwebsite · KI-Bildmotiv': 'Example website · AI-generated image',
  'Passende Ergebnisse für Ihren Betrieb': 'Relevant outcomes for your business',
  'Passende Projekte': 'Better-fit projects',
  'Leistung, Region und Projektumfang früh klären':
    'Clarify the work, location and project scope early.',
  'Einfacher Bewerbungsweg': 'Easier applications',
  'So zeigen Sie, wie es bei Ihnen ist zu arbeiten':
    'Show people what it is like to work with you.',
  'Weniger Arbeit für Sie': 'Less admin for you',
  'Wir schreiben, gestalten und verbessern.': 'We write, design and keep improving.',
  'Für Aufträge. Für Ihr Team. Für Ihren Alltag.':
    'For your projects. Your team. Your working day.',
  'Ihr Anfrage- und Bewerber-System.': 'Your website. Working for your business.',
  'Wir kümmern uns, dass die richtigen Kunden und Bewerber zu Ihnen finden.':
    'We help the right customers and candidates find you.',
  'Die Basis: Ihre Website, komplett von uns umgesetzt.':
    'The foundation: your website, built for you.',
  'Individuelle Gestaltung · Texte & Bildauswahl · Monatliche Analyse & Verbesserungen':
    'Custom design · Copy & image selection · Monthly review & improvements',
  'In Ihrer Region gefunden werden': 'Get found in your area',
  'Wir richten Ihre Seiten auf Ihre Leistungen und Ihr Einzugsgebiet aus. Ihr Google-Unternehmensprofil prüfen wir mit Ihnen und bereiten passende Angaben vor.':
    'We focus your pages on your services and the area you cover. We review your Google Business Profile with you and prepare relevant updates.',
  'Vor dem Rückruf schon mehr wissen': 'Know more before you call back',
  'Ein kurzer Anfrageweg fragt nach Vorhaben, Ort und Umfang. So können Sie vor dem ersten Rückruf besser einschätzen, ob das Projekt zu Ihrem Betrieb passt.':
    'A short enquiry form asks about the project, location and scope. You can assess whether the work suits your business before you pick up the phone.',
  'Guten Leuten den Einstieg erleichtern': 'Make it easy for good people to apply',
  'Wenn Sie einstellen, zeigen wir Team, Arbeitsalltag und echte Vorteile auf einer eigenen Karriereseite. Ein kurzer Bewerbungsweg macht den ersten Kontakt einfach.':
    'When you are hiring, a dedicated careers page shows your team, everyday work and real benefits. A short application process makes the first contact easy.',
  'Seiten, Funktionen, Kosten und laufende Betreuung halten wir vor dem Start in Ihrem Angebot fest.':
    'Before work starts, your proposal sets out the pages, features, costs and ongoing care.',
  'Was passt zu meinem Betrieb?': 'What would work for my business?',
  'Kann ich diesem Betrieb vertrauen?': 'Can I trust this business?',
  'Setzt er mein Vorhaben so um, wie ich es mir vorstelle?':
    'Will they bring my project to life the way I imagine it?',
  'Was eine gute Website zeigt': 'What a good website shows',
  'Leistungen verstehen': 'Understand the services',
  'Was genau bekomme ich?': 'What exactly do they offer?',
  'Arbeit sehen': 'See the work',
  'Passt der Stil zu mir?': 'Is their style right for me?',
  'Nächsten Schritt kennen': 'Know the next step',
  'Wie kann ich anfragen?': 'How do I get in touch?',
  'Gestaltungsbeispiel: maßgefertigter Innenausbau': 'Design example: bespoke interior joinery',
  'KI-generierte Illustration: Küchenplanung, Zuschnitt an der Kreissäge und Möbelmontage':
    'AI-generated illustration: kitchen design, panel saw cutting and cabinet installation',
  'KI-generierte Illustration: Schreiner und Kundin besprechen einen Küchenentwurf aus der Vogelperspektive':
    'AI-generated illustration: overhead view of a joiner and customer discussing a kitchen design',
  'DAS bieten Sie an.': 'THIS is what you offer.',
  'Ihre Leistungen klar dargestellt, helfen Besuchern einzuschätzen, ob ihr Vorhaben gut umgesetzt wird.':
    'Clearly presented services help visitors understand how well you can deliver their project.',
  'Ihre Zeit gehört Ihrem Betrieb.': 'Your time belongs to your business.',
  'Sie erzählen.': 'You tell us about your business.',
  'Wir machen daraus Ihren Auftritt.': 'We turn it into your website.',
  'Keine Texte am Wochenende schreiben. Keine Bilder zusammensuchen, bevor Sie überhaupt anfragen. Wir führen Sie durch die wenigen Dinge, die wir von Ihnen brauchen.':
    'No weekend copywriting. No need to gather photos before you even get in touch. We guide you through the few things we need from you.',
  'Ihr Teil': 'Your part',
  'Von Ihrem Betrieb und Ihren Wunschprojekten erzählen, vorhandene Fotos teilen und den fertigen Entwurf prüfen.':
    'Tell us about your business and ideal projects, share any existing photos and review the finished draft.',
  'Unser Teil': 'Our part',
  'Texte schreiben, Bilder auswählen, Seiten gestalten, die Technik einrichten und den Auftritt jeden Monat weiterentwickeln.':
    'Write the copy, select images, design the pages, set up the technology and improve your website every month.',
  'Wie entstehen die Inhalte?': 'How do we create the content?',
  'Im Gespräch erfassen wir Ihre Leistungen, Ihre Arbeitsweise und die Fragen Ihrer Kunden. Daraus erstellen wir professionelle, SEO-optimierte Texte. Wir nutzen passende vorhandene Bilder und entwickeln bei Bedarf neue Materialien. Was gebraucht wird und welchen Umfang das hat, klären wir gemeinsam.':
    'In our conversation, we learn about your services, how you work and the questions your customers ask. We use this to write professional, SEO-optimised copy. We select suitable existing images and create new materials where needed. Together, we agree what is required and what is included.',
  'Illustration der Inhaltserarbeitung: Bildauswahl, Eichenmuster und Website-Skizze':
    'Content creation illustration: selected photos, an oak sample and a website sketch',
  'Vom Betriebswissen zum passenden Auftritt. KI-generierte Illustration.':
    'From business knowledge to the right website. AI-generated illustration.',
  'In vier Schritten zu Ihrem neuen Auftritt.': 'In four steps to your new website.',
  'Wir beginnen mit den Seiten, die Ihrem Betrieb zuerst helfen. Was dafür gebraucht wird und wann der erste Auftritt online gehen kann, vereinbaren wir gemeinsam.':
    'We start with the pages that will help your business first. Together, we agree what is needed and when the first version can go live.',
  'Notizen zu Betrieb, Leistungen und Wünschen': 'Notes about the business, its services and goals',
  Kennenlernen: 'Getting to know you',
  'Wir lernen Ihren Betrieb kennen.': 'We get to know your business.',
  'Was wir besprechen': 'What we discuss',
  'Wir sprechen über Leistungen, Wunschkunden und den bisherigen Auftritt. Daraus legen wir Seiten, Funktionen und Umfang fest.':
    'We discuss your services, ideal customers and existing website. Together, we define the pages, features and scope.',
  'Website-Skizze und violetter Stift': 'Website sketch and a violet pencil',
  Gestalten: 'Designing your website',
  'Wir geben Ihrer Arbeit den passenden Auftritt.':
    'We give your work the presentation it deserves.',
  'Was wir erarbeiten': 'What we create',
  'Wir schreiben die Texte, wählen Bilder aus oder entwickeln benötigte Materialien und gestalten die Seiten mit dem passenden Anfrageweg.':
    'We write the copy, select images or create the materials you need, then design the pages with a suitable enquiry process.',
  'Website-Entwurf auf Laptop und Smartphone': 'Website draft on a laptop and smartphone',
  'Gemeinsam anprobieren': 'The final fitting',
  'Die Anprobe für Ihre Website.': 'We check the fit together.',
  'Was wir gemeinsam prüfen': 'What we review together',
  'Passt die Sprache? Zeigen die Bilder Ihren Betrieb? Funktioniert die Anfrage? Gemeinsam prüfen wir den Entwurf und arbeiten die letzten Anpassungen ein.':
    'Do the words sound like you? Do the images represent your business? Does the enquiry process work? We review the draft together and make the final adjustments.',
  'Beispiel einer abgestimmten Website auf einem Bildschirm':
    'Example of a finished website on a screen',
  'Online gehen': 'Going live',
  'Nach Ihrer Freigabe geht es online.': 'We go live once you approve.',
  'Was vor dem Start passiert': 'What happens before launch',
  'Wir prüfen die vereinbarten Funktionen einschließlich des Anfrageeingangs und veröffentlichen die abgestimmte Website.':
    'We test the agreed features, including how enquiries reach you, and publish the approved website.',
  'Die Bildmotive veranschaulichen den Ablauf und sind KI-generiert.':
    'These AI-generated images illustrate the process.',
  'Platz für echte Arbeit.': 'A space for real work.',
  'Ihr kostenloser Website-Check': 'Your free website review',
  'Erst Klarheit. Dann entscheiden.': 'Get clarity. Then decide.',
  'Sie bekommen eine persönliche Einschätzung mit drei konkreten Verbesserungen für Ihre bestehende oder geplante Website.':
    'Get a personal assessment with three practical improvements for your existing or planned website.',
  'Kostenlos. Unverbindlich.': 'Free. No obligation.',
  'Ein Blick von außen': 'A fresh look',
  'Wo wird Ihr Angebot noch nicht klar? Wo könnten Kunden oder Bewerber aussteigen?':
    'Where could your offer be clearer? What might stop customers or candidates from getting in touch?',
  'Drei konkrete Verbesserungen': 'Three practical improvements',
  'Was Sie an Inhalten, Vertrauen oder dem Weg zur Anfrage verbessern können.':
    'What you could improve in your content, credibility or enquiry process.',
  'Ein sinnvoller erster Schritt': 'A useful first step',
  'Welche Änderung wir zuerst angehen würden und warum. Danach entscheiden Sie, ob Sie mit uns sprechen möchten.':
    'Which change we would make first, and why. You decide whether you would like to talk to us afterwards.',
  'Jetzt die richtigen Projekte und gute Mitarbeiter reinholen':
    'Start attracting the right projects and great people',
  'Vier Fragen und wir haben ein Kennenlerngespräch. Wir schauen uns Ihren Auftritt an und melden uns umgehend persönlich mit einer Einschätzung.':
    'Answer four questions to get started with an introductory conversation. We will review your website and get back to you promptly with a personal assessment.',
  'Keine Vorbereitung nötig. Keine Verpflichtung, ein Website-Projekt zu beauftragen.':
    'No preparation needed. No obligation to commission a website.',
  Zurück: 'Back',
  Weiter: 'Continue',
  'JavaScript ist deaktiviert. Schreiben Sie uns direkt per E-Mail.':
    'JavaScript is disabled. Please email us directly.',
  'Noch eine Frage?': 'Still have a question?',
  'Ist der Website-Check wirklich kostenlos?': 'Is the website review really free?',
  'Ja. Die erste Einschätzung mit drei Verbesserungsmöglichkeiten kostet 0 Euro. Sie gehen damit keine Verpflichtung ein. Ein Gespräch oder ein Website-Projekt ist Ihre Entscheidung.':
    'Yes. The initial assessment with three practical improvements costs €0 and comes with no obligation. You decide whether to have a conversation or commission a website.',
  'Was kostet die Website mit Betreuung?': 'What does a website with ongoing care cost?',
  'Sie erhalten ein individuelles Angebot. Aufbau und laufende Betreuung werden getrennt ausgewiesen, mit klaren Leistungen und Kosten. Sie entscheiden vor Beginn, ob das Angebot zu Ihrem Betrieb passt.':
    'You receive a tailored proposal. The build and ongoing care are listed separately, with clear deliverables and costs. You decide whether it suits your business before work begins.',
  'Brauchen wir fertige Texte und Bilder?': 'Do we need finished copy and images?',
  'Nein. Für den Check reichen Ihre Antworten und, falls vorhanden, Ihre Website-Adresse. Für die Umsetzung erzählen Sie uns von Ihrem Betrieb. Wir schreiben die Texte, wählen vorhandene Bilder aus und klären, was zusätzlich gebraucht wird.':
    'No. For the review, your answers and an existing website address, if you have one, are enough. For the build, you tell us about your business. We write the copy, select existing images and agree what else is needed.',
  'Kann unsere bestehende Website bleiben?': 'Can we keep our existing website?',
  'Wir prüfen, was sich weiterverwenden lässt. Der Check kann auch ergeben, dass gezielte Verbesserungen sinnvoller sind als ein kompletter Neuaufbau.':
    'We check what can be reused. The review may show that focused improvements make more sense than a complete rebuild.',
  'Wie schnell können wir starten?': 'How soon can we start?',
  'Das hängt von den benötigten Seiten, vorhandenen Inhalten und Ihren Freigaben ab. Wir vereinbaren vor dem Start einen konkreten Ablauf und priorisieren die Seiten, die zuerst gebraucht werden.':
    'That depends on the pages needed, existing content and your approvals. Before work starts, we agree a clear schedule and prioritise the pages you need first.',
  'Ist eine Karriereseite dabei?': 'Does the package include a careers page?',
  'Wenn Sie Mitarbeiter suchen, planen wir eine Karriereseite mit Einblicken in Ihren Betrieb und einem einfachen Bewerbungsweg ein. Welche Inhalte und Funktionen Sie dafür brauchen, steht in Ihrem Angebot.':
    'If you are hiring, we plan a careers page with a look inside your business and an easy application process. Your proposal specifies the content and features you need.',
  'Was passiert nach dem Start?': 'What happens after launch?',
  'Wir schauen monatlich auf die verfügbaren Such- und Nutzungsdaten sowie Ihre Rückmeldungen zu Anfragen. Daraus entwickeln wir konkrete Verbesserungen und setzen sie im vereinbarten Rahmen um.':
    'Each month, we review available search and usage data along with your feedback on enquiries. We use this to develop and implement practical improvements within the agreed scope.',
  'Garantieren Sie Aufträge oder Bewerbungen?': 'Do you guarantee projects or applications?',
  'Eine feste Anzahl können wir nicht zusagen. Nachfrage, Angebot und Ihre Region spielen mit hinein. Wir verbessern die Voraussetzungen: klare Leistungen, überzeugende Einblicke und einen einfachen Weg zum Kontakt.':
    'We cannot promise a fixed number. Demand, your offering and your area all play a part. We improve the foundations: clear services, useful insights into your work and an easy way to get in touch.',
  'VibePerform – zum Seitenanfang': 'VibePerform – back to top',
  Impressum: 'Legal notice',
  Datenschutz: 'Privacy',
  'Websites für Handwerksbetriebe.': 'Websites for trade businesses.',
  'Gestaltet. Betreut. Weiterentwickelt.': 'Designed. Maintained. Improved.',
  'Das haben Sie umgesetzt.': 'Here is what you have built.',
  'Eigene Arbeiten machen Qualität und Ausführung nachvollziehbar. Wir setzen in Szene, was Sie leisten können.':
    'Your own projects show the quality of your work. We showcase what you can do.',
  'So beginnt ein Projekt mit Ihnen.': 'Here is how a project with you starts.',
  'Ein verständlicher nächster Schritt macht es Interessenten leicht, ihr Vorhaben anzufragen.':
    'A clear next step makes it easy for potential customers to tell you about their project.',
};
export function websiteCopy(locale: 'de' | 'en') {
  return (source: string): string => {
    if (locale === 'de')
      return source.replaceAll('Website', 'Webseite').replaceAll('Webseite-', 'Webseiten-');
    if (!(source in englishWebsiteCopy))
      throw new Error(`Missing website service translation: ${source}`);
    return englishWebsiteCopy[source];
  };
}
