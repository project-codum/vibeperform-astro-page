export const chapters = [
  {
    id: 'vorher',
    name: 'Vorher',
    label: 'Vorher · Entwurf vom 9. Oktober 2026',
    title: 'Versteht man das Thema',
    emphasis: 'auf den ersten Blick?',
    copy: 'Im ersten Entwurf standen die Überschrift und eine lesende Familie nebeneinander. Das Foto zeigte, wer das Buch liest. Wie der See, das Haus oder die Gastgeber zur Geschichte werden, musste sich ein Hotelier selbst vorstellen.',
    start: 0,
    voice:
      'Wunderweltkids macht Kinderbücher! Ausgangspunkt war ein Auftritt mit einer klassischen Überschrift und Produktbild daneben.',
  },
  {
    id: 'nachher',
    name: 'Hero-Idee',
    label: 'Nachher · Unsere Idee für den Einstieg',
    title: 'Wir zeigen direkt ein Hotel',
    emphasis: 'und animieren die Zeichnung.',
    copy: 'Wir schlugen vor, das Hotel und seine Buchszene aus demselben Blickwinkel zu zeigen. Im bereitgestellten Film wird das Haus rechts am See genau an derselben Stelle zur Buchszene.',
    start: 7.08,
    voice:
      'Unser Vorschlag war, die Verwandlung gleich im ersten Bild zu zeigen. Hier mit einer Animation direkt über das originale Haus rechts am See.',
  },
  {
    id: 'blaettern',
    name: 'Buchanimation',
    label: 'Unsere Arbeit · Die Buchanimation',
    title: 'Aus einem Textblock',
    emphasis: 'wird ein digitales Bucherlebnis.',
    copy: 'Gemeinsam mit Wunderwelt Kids verlegten wir die Einsatzideen in die vorhandene Buchanimation.',
    start: 15.08,
    voice:
      'Die Einsatzideen standen zuerst in einem eigenen Textabschnitt. Gemeinsam mit Wunderwelt Kids haben wir sie ins blätterbare Buch geholt. Das Willkommensgeschenk zeigen wir an der Rezeption, das Andenken auf dem Hotelbett. Mit dem Hotelshop endet die kleine Bildfolge.',
  },
  {
    id: 'formate',
    name: 'Buchformate',
    label: 'Unsere Arbeit · Das Angebot ordnen',
    title: 'Wir zeigen die Angebotsoptionen',
    emphasis: 'grafisch und erlebbar.',
    copy: 'Wir gliederten das Angebot in zwei Buchformate und zeigten mit drei Beispielen, was ein Hotel bestellen kann.',
    start: 29.4,
    voice:
      'Für die Hotelauflage haben wir den Bücherstapel als Beispiel gewählt. Eine Geschichte für das Haus, jedes Exemplar gleich. Bei der Gästeausgabe zeigen wir den Namen des Kindes auf dem Umschlag. Das Wimmelbuch zeigen wir offen.',
  },
  {
    id: 'projektablauf',
    name: 'Projektablauf',
    label: 'Unsere Arbeit · Den Ablauf zeigen',
    title: 'Wir zeigen den Ablauf',
    emphasis: 'Schritt für Schritt verständlich.',
    copy: 'Der Ablauf auf der Hotel-Webseite trennt das kostenlose Kennenlernen vom kostenpflichtigen Konzept. Die Demo zeigt die ersten drei Schritte.',
    start: 40.68,
    voice:
      'Vor der Anfrage sollte klar sein, wozu sich ein Hotel verpflichtet. Deshalb zeigen wir beim Scrollen, wie jeder Schritt in den nächsten übergeht.',
  },
  {
    id: 'abschluss',
    name: 'Kennenlerngespräch',
    label: 'Dein Website-Projekt',
    title: 'Wie wird dein Angebot',
    emphasis: 'auf Anhieb verständlich?',
    copy: 'Wenn du einen professionellen Auftritt brauchst, dann buche dir jetzt dein Kennenlerngespräch.',
    start: 48.16,
    voice:
      'Also, wenn du einen professionellen Auftritt brauchst, dann buche dir jetzt dein Kennenlerngespräch.',
  },
];

// Offsets from the start of each spoken chapter, in seconds.
export const storyCues = {
  firstDraft: 2.6,
  chapterScroll: 0.5,
  illustration: 5.6,
  spreads: [0, 10.28, 12.05],
  editions: [0, 6.05, 9.72],
  editionScroll: 0.86,
  editionsOverview: 10.43,
  overviewScroll: 0.7,
  pageTurn: 1.22,
  process: [0.9, 5.56, 6.81],
  processScroll: 0.84,
};

export const media = '/case-studies/wunderwelt-kids';
export const processSteps = ['Kennenlernen', 'Das Konzept entwickeln', 'Ihr Buch ausarbeiten'];
export const offers = [
  {
    image: 'hotelauflage',
    title: 'Warum wir einen Stapel zeigen',
    label: 'Geschichtenbuch · Hotelauflage',
    text: 'Gleiche Einbände machen die Auflage sichtbar. Das Hotel bestellt eine Geschichte für sein Haus und bekommt sie in mehreren Exemplaren.',
    alt: 'Stapel identischer Geschichtenbücher mit dem Hotel auf dem Einband',
  },
  {
    image: 'gaesteausgabe',
    title: 'Warum der Name aufs Bild gehört',
    label: 'Geschichtenbuch · Gästeausgabe',
    text: 'Auf diesem Umschlag steht „Teodor“. An einem konkreten Namen lässt sich zeigen, was „personalisiert“ für eine Gastfamilie bedeutet.',
    alt: 'Personalisierter Einband mit dem Namen des Gastkindes',
  },
  {
    image: 'wimmelbuch',
    title: 'Warum wir das Buch aufschlagen',
    label: 'Wimmelbuch · Hotelauflage',
    text: 'Der Umschlag allein würde den Unterschied verdecken. Auf der Doppelseite lässt sich sofort selbst nach kleinen Hotelszenen suchen.',
    alt: 'Illustrierte Doppelseite mit vielen kleinen Szenen aus dem Hotel',
  },
];

export const bookPages = [
  {
    image: 'hotel-book-welcome',
    caption:
      'Die Einsatzideen standen im ersten Entwurf in einem eigenen Textblock. Wir holten sie ins Buch. Die erste Doppelseite zeigt den Moment der Übergabe am Empfang.',
    title: 'Willkommensgeschenk',
    printTitle: 'Willkommens\u00adgeschenk',
    alt: 'Eine Familie bekommt am Empfang ein illustriertes Buch überreicht.',
    text: 'An der Rezeption bekommt die Familie ein Buch, in dem die Kinder ihr Urlaubshotel entdecken.',
  },
  {
    image: 'hotel-book-room-gift',
    caption:
      'Für das Andenken wechseln wir vom Empfang aufs Hotelzimmer. Das Buch auf dem Bett erzählt mit einem Bild, was die Familie später mit nach Hause nimmt.',
    title: 'Erinnerung an den Aufenthalt',
    alt: 'Ein Kinderbuch liegt auf dem Hotelbett mit Blick auf die Berge.',
    text: 'Auf dem Hotelbett liegt die Geschichte des Hauses. Als Andenken reist sie mit der Familie nach Hause.',
  },
  {
    image: 'hotel-book-family-reading',
    caption:
      'Der Hotelshop schließt die Bildfolge ab. Hotels haben damit beim Blättern drei konkrete Situationen gesehen, in denen sie ihr Buch einsetzen können.',
    title: 'Produkt im Hotelshop',
    alt: 'Eine Familie liest gemeinsam in der Hotellounge.',
    text: 'Im Hotelshop können Gäste das Buch für sich oder als Geschenk kaufen.',
  },
];
