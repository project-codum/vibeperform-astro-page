// The Worker receives the same ID in either language, regardless of display order.
const projects = [
  { id: 'new', de: 'Eine neue Webseite', en: 'A new website' },
  { id: 'improve', de: 'Bestehende Webseite verbessern', en: 'Improve an existing website' },
  { id: 'unsure', de: 'Noch nicht sicher', en: 'Not sure yet' },
] as const;
const trades = [
  { id: 'property-maintenance', de: 'Hausmeisterservice', en: 'Property maintenance' },
  { id: 'joinery', de: 'Schreinerei', en: 'Joinery or cabinetmaking' },
  { id: 'carpentry', de: 'Zimmerei', en: 'Carpentry or timber construction' },
  { id: 'construction', de: 'Bauunternehmen', en: 'Building contractor' },
  { id: 'other', de: 'Anderer Handwerksbetrieb', en: 'Another trade business' },
] as const;
const priorities = [
  { id: 'services', de: 'Leistungen klar erklären', en: 'Explain services clearly' },
  { id: 'portfolio', de: 'Eigene Arbeiten sichtbar machen', en: 'Show finished work clearly' },
  { id: 'enquiries', de: 'Passendere Projektanfragen', en: 'Better-fit project enquiries' },
  { id: 'hiring', de: 'Mitarbeiter gewinnen', en: 'Attract new team members' },
  { id: 'appearance', de: 'Den Auftritt modernisieren', en: 'Modernise our website' },
  { id: 'unsure', de: 'Noch nicht sicher', en: 'Not sure yet' },
] as const;

function localize(options: readonly { id: string; de: string; en: string }[], locale: 'de' | 'en') {
  return options.map((option) => ({ id: option.id, label: option[locale] }));
}

export const websiteInquiryContent = {
  de: {
    steps: [
      {
        label: 'Vorhaben',
        title: 'Was möchten Sie zuerst klären?',
        options: localize(projects, 'de'),
      },
      {
        label: 'Betriebsart',
        title: 'Was für einen Betrieb führen Sie?',
        options: localize(trades, 'de'),
      },
      {
        label: 'Schwerpunkt',
        title: 'Was ist Ihnen im ersten Schritt wichtig?',
        options: localize(priorities, 'de'),
      },
      {
        label: 'Bestehende Webseite',
        title: 'Gibt es schon eine Webseite?',
        type: 'url',
      },
      { label: 'Abschluss', title: 'Fast geschafft. Wohin dürfen wir antworten?', type: 'summary' },
    ],
    other: 'Welches Handwerk? (optional)',
    otherHint: 'z. B. Elektroinstallation',
    urlHint: 'Wenn vorhanden, können Sie die Adresse ergänzen. Dieser Schritt ist optional.',
    urlLabel: 'Ihre bisherige Webseite (optional)',
    urlPlaceholder: 'www.ihr-betrieb.de',
    noteHint: 'Ein Wunsch oder eine Frage genügt. Sie können diesen Schritt auch überspringen.',
    noteLabel: 'Ihre Ergänzung (optional)',
    notePlaceholder: 'Was soll Ihre Webseite zuerst leichter machen?',
    summaryHint: 'Was wünschen Sie sich für Ihre Webseite? Ein paar Worte genügen.',
    emailLabel: 'An welche E-Mail-Adresse sollen wir uns bei Ihnen melden?',
    emailHint: 'Wir nutzen Ihre Angaben, um persönlich zu antworten.',
    emailPlaceholder: 'name@ihr-betrieb.de',
    none: 'Keine Angabe',
    edit: 'Ändern',
    editLabel: 'ändern',
    questionLabel: 'Frage',
    contactLabel: 'Kontakt',
    next: 'Weiter',
    skip: 'Weiter / überspringen',
    apply: 'Änderung übernehmen',
    submit: 'Kostenlosen Check anfragen',
    back: 'Zurück',
    selectError: 'Bitte wählen Sie eine Antwort aus.',
    urlError: 'Bitte eine Webseiten-Adresse eingeben oder das Feld leer lassen.',
    emailError: 'Bitte eine gültige E-Mail-Adresse eingeben.',
    review: 'Ihre bisherigen Angaben prüfen',
    sending: 'Wird gesendet …',
    rateError:
      'Bitte warten Sie eine Minute und versuchen Sie es dann erneut. Ihre Angaben bleiben erhalten.',
    successTitle: 'Vielen Dank. Ihre Anfrage ist angekommen.',
    successBody:
      'Marlon schaut sich Ihren Auftritt an und meldet sich umgehend persönlich mit einer Einschätzung und drei konkreten Verbesserungsmöglichkeiten. Dabei stimmen wir auch ein Kennenlerngespräch mit Ihnen ab.',
    successReference: 'Ihre Anfragenummer',
    retryError:
      'Das Absenden hat nicht geklappt. Ihre Angaben bleiben erhalten. Bitte versuchen Sie es erneut.',
    timeoutError:
      'Wir konnten den Eingang noch nicht bestätigen. Ihre Angaben bleiben erhalten. Bitte versuchen Sie es erneut.',
    unavailableError:
      'Das Formular ist gerade nicht verfügbar. Bitte versuchen Sie es später erneut.',
    messageError: 'Bitte kürzen Sie Ihre Nachricht auf höchstens 1.000 Zeichen.',
    privacy: 'Datenschutz',
    honeypot: 'Dieses Feld bitte leer lassen',
    newInquiry: 'Weitere Anfrage starten',
  },
  en: {
    steps: [
      {
        label: 'Project focus',
        title: 'What should we sort out first?',
        options: localize(projects, 'en'),
      },
      {
        label: 'Business type',
        title: 'What kind of business do you run?',
        options: localize(trades, 'en'),
      },
      {
        label: 'Priority',
        title: 'What should we focus on first?',
        options: localize(priorities, 'en'),
      },
      {
        label: 'Existing website',
        title: 'Do you already have a website?',
        type: 'url',
      },
      { label: 'Review', title: 'Almost done. Where should we send your review?', type: 'summary' },
    ],
    other: 'Which trade? (optional)',
    otherHint: 'e.g. electrical installation',
    urlHint: 'Add your current website address if you have one. This step is optional.',
    urlLabel: 'Your existing website (optional)',
    urlPlaceholder: 'www.your-business.com',
    noteHint: 'A wish or a question is enough. You can also skip this step.',
    noteLabel: 'Additional details (optional)',
    notePlaceholder: 'What should your new website do first?',
    summaryHint: 'What would you like your website to do? A few words are enough.',
    emailLabel: 'Which email address should we reply to?',
    emailHint: 'We use your details so we can respond personally.',
    emailPlaceholder: 'name@your-business.com',
    none: 'Not provided',
    edit: 'Edit',
    editLabel: 'edit',
    questionLabel: 'Question',
    contactLabel: 'Contact details',
    next: 'Continue',
    skip: 'Continue / skip',
    apply: 'Save change',
    submit: 'Request free review',
    back: 'Back',
    selectError: 'Please choose an answer.',
    urlError: 'Please enter a website address or leave the field empty.',
    emailError: 'Please enter a valid email address.',
    review: 'Review your earlier answers',
    sending: 'Sending …',
    rateError: 'Please wait a minute, then try again. Your answers are still here.',
    successTitle: 'Thank you. We have received your review request.',
    successBody:
      'Marlon will review your website and get back to you promptly with a personal assessment and three practical improvements. We will also arrange an introductory conversation with you.',
    successReference: 'Your enquiry reference',
    retryError: 'We could not send your enquiry. Your answers are still here. Please try again.',
    timeoutError:
      'We could not confirm receipt yet. Your answers are still here. Please try again.',
    unavailableError: 'The form is currently unavailable. Please try again later.',
    messageError: 'Please keep your message to 1,000 characters or fewer.',
    privacy: 'Privacy',
    honeypot: 'Please leave this field empty',
    newInquiry: 'Start another review request',
  },
} as const;
