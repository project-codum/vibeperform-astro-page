import { bookingPath, contactEmail } from '../lib/siteMetadata';
import { homeContent } from './homeContent';

const lastUpdatedDe = '6. November 2026';
const lastUpdatedEn = '6 November 2026';

export const legalContent = {
  de: {
    imprint: {
      nav: homeContent.de.nav,
      metaTitle: 'Impressum - Vibeperform',
      metaDescription: 'Impressum und Anbieterkennzeichnung von Vibeperform.',
      kicker: 'Rechtliches',
      title: 'Impressum',
      intro: [
        'Angaben nach § 5 Digitale-Dienste-Gesetz (DDG).',
        'VibePerform ist der Geschäftsauftritt von Marlon Dietrich als Einzelunternehmer.',
      ],
      noticeTitle: '',
      noticeItems: [],
      sections: [
        {
          title: 'Diensteanbieter',
          paragraphs: [
            'Marlon Dietrich',
            'VibePerform',
            'Brecherspitzstraße 9',
            '81541 München',
            'Deutschland',
            'Einzelunternehmer',
          ],
        },
        {
          title: 'Kontakt',
          paragraphs: [
            `E-Mail: <a href="mailto:${contactEmail}">${contactEmail}</a>`,
            `Terminbuchung: <a href="${bookingPath('de')}">Erstgespräch buchen</a>`,
          ],
        },
        {
          title: 'Wirtschafts-Identifikationsnummer (W-IdNr.)',
          paragraphs: ['DE466147546'],
        },
        {
          title: 'Verantwortlich für redaktionelle Inhalte',
          paragraphs: ['Marlon Dietrich, Anschrift wie oben.'],
        },
        {
          title: 'Tätigkeit',
          paragraphs: [
            'VibePerform bietet Leistungen rund um Unternehmenswebsites und Google-Unternehmensprofile an, darunter Erstellung, Betreuung, Suchmaschinenoptimierung, Inhalte und Grafiken. KI-Beratung ergänzt das Angebot.',
          ],
        },
        {
          title: 'Verbraucherstreitbeilegung',
          paragraphs: [
            'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
          ],
        },
        {
          title: 'Haftung für eigene Inhalte und externe Links',
          paragraphs: [
            'Als Diensteanbieter sind wir für eigene Inhalte nach den allgemeinen Gesetzen verantwortlich. Externe Links prüfen wir bei Einbindung sorgfältig; für Inhalte externer Seiten sind ausschließlich deren Betreiber verantwortlich.',
            'Sollten rechtswidrige Inhalte über verlinkte Seiten bekannt werden, entfernen wir die entsprechenden Links nach Prüfung.',
          ],
        },
      ],
      updatedLabel: 'Stand',
      updated: '6. November 2026',
    },
    privacy: {
      nav: homeContent.de.nav,
      metaTitle: 'Datenschutzerklärung - Vibeperform',
      metaDescription:
        'Datenschutzerklärung von VibePerform für Webseite, Anfrageformular, Terminbuchung und Analyse-Dienste.',
      kicker: 'Datenschutz',
      title: 'Datenschutzerklärung',
      intro: [
        'Diese Datenschutzerklärung erklärt, wie personenbezogene Daten auf der Website von VibePerform verarbeitet werden.',
        'Sie umfasst den Websitebetrieb, das Anfrageformular, Umami Analytics und die Terminbuchung über Google Calendar.',
      ],
      noticeTitle: '',
      noticeItems: [],
      sections: [
        {
          title: '1. Verantwortlicher',
          paragraphs: [
            'Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
            'Marlon Dietrich<br />VibePerform<br />Brecherspitzstraße 9<br />81541 München<br />Deutschland',
            `E-Mail: <a href="mailto:${contactEmail}">${contactEmail}</a>`,
          ],
        },
        {
          title: '2. Websitebetrieb über Cloudflare',
          paragraphs: [
            'Die Website wird über Cloudflare Workers mit Workers Static Assets bereitgestellt. Cloudflare, Inc. und verbundene Unternehmen, darunter Cloudflare Germany GmbH, verarbeiten beim Aufruf technische Verbindungs- und Zugriffsdaten wie IP-Adresse, Zeitpunkt, angeforderte URL sowie Browser- und Geräteinformationen, um die Website auszuliefern und vor Missbrauch zu schützen.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt im sicheren und zuverlässigen Betrieb der Website.',
            'Cloudflare betreibt ein globales Netzwerk; eine Verarbeitung außerhalb des Europäischen Wirtschaftsraums kann daher nicht ausgeschlossen werden. Cloudflares veröffentlichter Auftragsverarbeitungszusatz sieht für erforderliche Drittlandübermittlungen Standardvertragsklauseln vor. Welche Vertragsfassung für das Kundenkonto gilt, richtet sich nach dem dort geschlossenen Vertrag. Weitere Informationen: <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noreferrer noopener">Cloudflare-Datenschutzhinweise</a> und <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer noopener">Cloudflare-Auftragsverarbeitungszusatz</a>.',
          ],
        },
        {
          title: '3. Consent-Management',
          paragraphs: [
            'Das Consent-Tool ist derzeit deaktiviert. Es werden darüber aktuell keine Einwilligungsentscheidungen erfasst.',
          ],
        },
        {
          title: '4. Google Analytics',
          paragraphs: [
            'Google Analytics ist derzeit deaktiviert; das Google-Analytics-Skript wird nicht geladen.',
          ],
        },
        {
          title: '4a. Umami Analytics',
          paragraphs: [
            'Umami Cloud (Umami Software, Inc.) verwenden wir zur Auswertung von Seitenaufrufen. Dabei werden Seitenadresse, verweisende Webseite sowie Browser-, Geräte- und ungefähre Standortinformationen verarbeitet. Umami wird beim Seitenaufruf geladen und verwendet für die Standardstatistik keine Tracking-Cookies. URL-Suchparameter und Sprungmarken werden von unserer Einbindung ausgeschlossen. Formulareingaben und Antworten aus unserem Fragebogen werden nicht an Umami übermittelt. Informationen zur Verarbeitung durch den Anbieter finden Sie unter <a href="https://umami.is/privacy" target="_blank" rel="noreferrer noopener">Umami-Datenschutzhinweise</a>. Die Auswertung dient unserem berechtigten Interesse, die Nutzung und Verständlichkeit der Webseite zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).',
          ],
        },
        {
          title: '5. Terminbuchung über Google Calendar',
          paragraphs: [
            'Das Buchungsformular ruft freie Zeiten über unseren Server ab. Unser Server fragt dafür die Verfügbarkeit bei Google Calendar ab. Wenn Sie buchen, übermittelt unser Server Ihre E-Mail-Adresse und die Terminzeit an Google Calendar. Google erstellt den Termin, verschickt die Einladung und erstellt den Google-Meet-Link für das Gespräch. Wenn Sie Google Meet aufrufen, verbindet sich Ihr Browser direkt mit Google.',
            'Um doppelte Buchungen zu vermeiden, speichern wir vorübergehend das Terminzeitfenster, eine zufällige Buchungskennung, den Bestätigungszeitpunkt und einen Prüfwert der Anfrage. Diese Daten werden nach Ende des Zeitfensters gelöscht.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn die Buchung zur Anbahnung oder Durchführung einer Zusammenarbeit erfolgt; ergänzend Art. 6 Abs. 1 lit. f DSGVO für effiziente Terminplanung und Kommunikation.',
            'Google-Calendar-Termine bleiben standardmäßig im Google-Workspace-/Google-Konto gespeichert, bis sie durch uns, durch einen Administrator oder nach den dort eingerichteten Lösch- und Aufbewahrungsregeln gelöscht werden. Wenn Google Vault oder eigene Aufbewahrungsregeln verwendet werden, gelten diese Regeln vorrangig.',
          ],
        },
        {
          title: '6. E-Mail-Kontakt',
          paragraphs: [
            `Wenn Sie uns per E-Mail an <a href="mailto:${contactEmail}">${contactEmail}</a> kontaktieren, verarbeiten wir Ihre E-Mail-Adresse, den Inhalt der Nachricht und die dabei anfallenden technischen Metadaten. Die Nachricht wird in dem E-Mail-Dienst verarbeitet, den Sie und wir für den Versand und Empfang nutzen.`,
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Nachricht auf einen Vertrag oder eine vorvertragliche Anfrage gerichtet ist; im Übrigen Art. 6 Abs. 1 lit. f DSGVO, weil wir berechtigte Anfragen beantworten.',
          ],
        },
        {
          title: '7. Anfrageformular',
          paragraphs: [
            'Wenn Sie das Anfrageformular absenden, verarbeiten wir die von Ihnen angegebenen Kontaktdaten und Angaben zum Vorhaben: E-Mail-Adresse, gewünschte Website-Leistung, Betriebsart, Schwerpunkt, Website-Adresse, gegebenenfalls weitere Tätigkeitsangaben und Freitext. Die Anfrage wird in einer Cloudflare-D1-Datenbank gespeichert und zur Bearbeitung per E-Mail an contact@vibeperform.com weitergeleitet. Cloudflare verarbeitet außerdem die IP-Adresse für den Schutz vor missbräuchlichen Anfragen.',
            'Beim kurzen Fragebogen in Blogbeiträgen verarbeiten wir stattdessen Ihre drei ausgewählten Antworten zur Aktualisierungshäufigkeit, zur Zuständigkeit für neue Inhalte und zu Hindernissen bei der Pflege Ihrer Webseite sowie Ihre E-Mail-Adresse und den Herkunftsartikel. Diese Angaben werden ebenfalls für die Bearbeitung Ihrer Anfrage gespeichert und weitergeleitet; damit ist keine Newsletter-Anmeldung verbunden.',
            'Beim Web Check auf der Startseite öffnet Ihr Browser die eingegebene Website für eine Vorschau. Dabei erhält der aufgerufene Server die für den Seitenabruf nötigen Verbindungsdaten. Wenn Sie das Ergebnis anfordern, speichern wir die Website-Adresse, Ihre E-Mail-Adresse und gegebenenfalls Ihre Telefonnummer in Cloudflare D1 und leiten sie per E-Mail zur Bearbeitung an uns weiter. Wir verwenden die Angaben für die persönliche Prüfung Ihrer Website und den Versand des Ergebnisses.',
            'Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf vorvertragliche Maßnahmen oder einen Vertrag gerichtet ist, und im Übrigen Art. 6 Abs. 1 lit. f DSGVO für die Bearbeitung und Beantwortung geschäftlicher Anfragen. Empfänger für Speicherung und Versand sind Cloudflare, Cloudflare Email Service und Google Workspace für den Empfang der Nachricht.',
            'Wir verwenden die Angaben nur für die Bearbeitung der Anfrage und bewahren sie so lange auf, wie dies dafür erforderlich ist. Danach löschen wir sie, soweit keine gesetzlichen Aufbewahrungspflichten oder erforderliche Rechtsansprüche entgegenstehen. Eine Anfrage lässt sich auch direkt per E-Mail stellen.',
          ],
        },
        {
          title: '8. Speicherdauer und Löschung',
          paragraphs: [
            'Wir speichern personenbezogene Daten nur so lange, wie es für den genannten Zweck erforderlich ist. Anfragen und Buchungsangaben löschen wir, sobald die Bearbeitung abgeschlossen ist und keine gesetzlichen Aufbewahrungspflichten oder erforderlichen Rechtsansprüche entgegenstehen. Für Anbieter-Dienste gelten zusätzlich deren jeweilige Einstellungen und Fristen.',
            'Geschäftliche Korrespondenz und Vertragsunterlagen bewahren wir auf, soweit gesetzliche handels- oder steuerrechtliche Aufbewahrungspflichten bestehen. Google-Analytics-Daten werden nach der für die Property eingestellten Frist gelöscht; aggregierte Berichte können länger bestehen bleiben.',
          ],
        },
        {
          title: '9. Freiwilligkeit und automatisierte Entscheidungen',
          paragraphs: [
            'Die Nutzung von Terminbuchung, E-Mail-Kontakt und Anfrageformular ist freiwillig. Ohne die erforderlichen Angaben können wir die jeweilige Anfrage nicht bearbeiten.',
            'Eine automatisierte Entscheidungsfindung mit rechtlicher Wirkung oder ähnlich erheblicher Beeinträchtigung findet nicht statt.',
          ],
        },
        {
          title: '10. Ihre Rechte',
          paragraphs: [
            'Sie haben nach Maßgabe der DSGVO insbesondere Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Soweit eine Verarbeitung auf Einwilligung beruht, können Sie diese Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen.',
            'Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren. Für nicht-öffentliche Stellen in Bayern ist dies das <a href="https://www.lda.bayern.de/de/kontakt.html" target="_blank" rel="noreferrer noopener">Bayerische Landesamt für Datenschutzaufsicht (BayLDA)</a>.',
          ],
        },
      ],
      updatedLabel: 'Stand',
      updated: lastUpdatedDe,
    },
  },
  en: {
    legalNotice: {
      nav: homeContent.en.nav,
      metaTitle: 'Legal Notice - Vibeperform',
      metaDescription: 'Legal notice and provider identification for Vibeperform.',
      kicker: 'Legal',
      title: 'Legal Notice',
      intro: [
        'Information according to Section 5 of the German Digital Services Act (DDG).',
        'VibePerform is the business name used by Marlon Dietrich as a sole proprietor.',
      ],
      noticeTitle: '',
      noticeItems: [],
      sections: [
        {
          title: 'Provider',
          paragraphs: [
            'Marlon Dietrich',
            'VibePerform',
            'Brecherspitzstraße 9',
            '81541 Munich',
            'Germany',
            'Sole proprietor',
          ],
        },
        {
          title: 'Contact',
          paragraphs: [
            `Email: <a href="mailto:${contactEmail}">${contactEmail}</a>`,
            `Appointment booking: <a href="${bookingPath('en')}">Book an introductory call</a>`,
          ],
        },
        {
          title: 'Economic identification number (W-IdNr.)',
          paragraphs: ['DE466147546'],
        },
        {
          title: 'Responsible for editorial content',
          paragraphs: ['Marlon Dietrich, address as above.'],
        },
        {
          title: 'Business activity',
          paragraphs: [
            'VibePerform provides services for business websites and Google Business Profiles, including website creation, maintenance, search engine optimisation, content and graphics. AI consulting complements these services.',
          ],
        },
        {
          title: 'Consumer dispute resolution',
          paragraphs: [
            'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
          ],
        },
        {
          title: 'Responsibility for content and external links',
          paragraphs: [
            'As a service provider we are responsible for our own content under general law. External links are checked carefully when added; the operators of linked pages remain solely responsible for their content.',
            'If unlawful linked content becomes known, we will review and remove the respective links.',
          ],
        },
      ],
      updatedLabel: 'Last updated',
      updated: '6 November 2026',
    },
    privacy: {
      nav: homeContent.en.nav,
      metaTitle: 'Privacy Policy - Vibeperform',
      metaDescription:
        'Privacy policy for the VibePerform website, inquiry form, appointment booking and analytics services.',
      kicker: 'Privacy',
      title: 'Privacy Policy',
      intro: [
        'This Privacy Policy explains how personal data is processed on the VibePerform website.',
        'It covers website operation, the inquiry form, Umami Analytics and the appointment booking through Google Calendar service.',
      ],
      noticeTitle: '',
      noticeItems: [],
      sections: [
        {
          title: '1. Controller',
          paragraphs: [
            'The controller within the meaning of the GDPR is:',
            'Marlon Dietrich<br />VibePerform<br />Brecherspitzstraße 9<br />81541 Munich<br />Germany',
            `Email: <a href="mailto:${contactEmail}">${contactEmail}</a>`,
          ],
        },
        {
          title: '2. Website operation via Cloudflare',
          paragraphs: [
            'The website is delivered through Cloudflare Workers with Workers Static Assets. Cloudflare, Inc. and its affiliates, including Cloudflare Germany GmbH, process technical connection and access data such as your IP address, request time, requested URL, and browser and device information to deliver the website and protect it from abuse.',
            'The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is the secure and reliable operation of the website.',
            'Cloudflare operates a global network, so processing outside the European Economic Area cannot be ruled out. Cloudflare’s published data processing addendum provides for Standard Contractual Clauses where required for restricted international transfers. The contract version applicable to a customer account depends on the agreement in place. More information: <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer noopener">Cloudflare Privacy Policy</a> and <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer noopener">Cloudflare Data Processing Addendum</a>.',
          ],
        },
        {
          title: '3. Consent management',
          paragraphs: [
            'The consent tool is currently disabled and does not collect consent decisions.',
          ],
        },
        {
          title: '4. Google Analytics',
          paragraphs: ['Google Analytics is currently disabled; its script is not loaded.'],
        },
        {
          title: '4a. Umami Analytics',
          paragraphs: [
            'We use Umami Cloud (Umami Software, Inc.) to analyse page views, including the page address, referring website, browser, device and approximate location information. Umami loads on page visits and does not use tracking cookies for its standard statistics. Our integration excludes URL query parameters and fragments. Form entries and questionnaire answers are not transmitted to Umami. See the <a href="https://umami.is/privacy" target="_blank" rel="noreferrer noopener">Umami privacy notice</a> for information about processing by the provider. Processing serves our legitimate interest in understanding and improving website use (Art. 6(1)(f) GDPR).',
          ],
        },
        {
          title: '5. Appointment booking via Google Calendar',
          paragraphs: [
            'The booking form loads available times through our server. Our server checks availability with Google Calendar. When you book, our server sends your email address and appointment time to Google Calendar. Google creates the event, sends the invitation and creates the Google Meet link for the call. When you join Google Meet, your browser connects directly to Google.',
            'To prevent duplicate bookings, we temporarily store the appointment window, a random booking ID, the confirmation time and a verification hash for the request. We delete these data after the appointment slot ends.',
            'The legal basis is Art. 6(1)(b) GDPR where the booking relates to pre-contractual steps or collaboration; additionally Art. 6(1)(f) GDPR for efficient scheduling and communication.',
            'Google Calendar appointments remain stored in the Google Workspace/Google account by default until we, an administrator or the applicable deletion and retention settings delete them. If Google Vault or custom retention rules are used, those rules take precedence.',
          ],
        },
        {
          title: '6. Email contact',
          paragraphs: [
            `If you contact us by email at <a href="mailto:${contactEmail}">${contactEmail}</a>, we process your email address, the content of your message and related technical metadata. The message is handled by the email service you and we use to send and receive it.`,
            'The legal basis is Art. 6(1)(b) GDPR where your message concerns a contract or pre-contractual request; otherwise Art. 6(1)(f) GDPR because we have a legitimate interest in answering genuine inquiries.',
          ],
        },
        {
          title: '7. Inquiry form',
          paragraphs: [
            'When you submit the inquiry form, we process the contact details and project information you provide: email address, requested website service, type of business, priority, website address, any additional trade details and free-text message. The inquiry is stored in a Cloudflare D1 database and forwarded by email to contact@vibeperform.com. Cloudflare also processes your IP address to protect the form against abusive requests.',
            'When you use Web Check on the homepage, your browser opens the website you entered to display a preview. The website’s server receives the connection data needed to load the page. If you request the results, we store the website address, your email address and your phone number if provided in Cloudflare D1 and forward these details to our team by email. We use them to review your website personally and send you the results.',
            'The short questionnaire in blog posts instead processes your three selected answers about update frequency, responsibility for new content and obstacles to maintaining your website, together with your email address and the source article. These details are likewise stored and forwarded to handle your inquiry; submitting them does not subscribe you to a newsletter.',
            'The legal basis is Art. 6(1)(b) GDPR where your request concerns pre-contractual steps or a contract, and otherwise Art. 6(1)(f) GDPR for handling and responding to business inquiries. Recipients for storage and delivery are Cloudflare, Cloudflare Email Service and Google Workspace, which receives the message.',
            'We use the information only to handle the inquiry and retain it for as long as needed for that purpose. We then delete it unless statutory retention duties or the need to establish, exercise or defend legal claims apply. You may also make an inquiry directly by email.',
          ],
        },
        {
          title: '8. Retention and deletion',
          paragraphs: [
            'We store personal data only for as long as required for the stated purpose. We delete inquiry and booking details when processing is complete unless statutory retention duties or the need to establish, exercise or defend legal claims apply. Provider services are also subject to their respective settings and retention periods.',
            'Business correspondence and contractual records are kept where statutory commercial or tax retention duties apply. Google Analytics data is deleted according to the period configured for the property; aggregated reports may remain available for longer.',
          ],
        },
        {
          title: '9. Voluntary information and automated decisions',
          paragraphs: [
            'Using appointment booking, email contact and the inquiry form is voluntary. Without the required information, we cannot process the respective request.',
            'No automated decision-making with legal or similarly significant effects takes place.',
          ],
        },
        {
          title: '10. Your rights',
          paragraphs: [
            'Subject to the GDPR requirements, you have rights of access, rectification, erasure, restriction of processing, data portability and objection. Where processing is based on consent, you may withdraw that consent at any time with effect for the future.',
            'You also have the right to lodge a complaint with a data protection supervisory authority. For private-sector organisations in Bavaria, this is the <a href="https://www.lda.bayern.de/de/kontakt.html" target="_blank" rel="noreferrer noopener">Bavarian State Office for Data Protection Supervision (BayLDA)</a>.',
          ],
        },
      ],
      updatedLabel: 'Last updated',
      updated: lastUpdatedEn,
    },
  },
} as const;

export type LegalLocale = keyof typeof legalContent;
export type LegalContent = {
  [L in LegalLocale]: (typeof legalContent)[L][keyof (typeof legalContent)[L]];
}[LegalLocale];
