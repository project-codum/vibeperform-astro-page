import type { Locale } from '../lib/siteMetadata';
interface Situation {
  title: string;
  body: string;
  detail?: string;
}
export const homeSituations: Record<Locale, Situation[]> = {
  de: [
    {
      title: 'Können die mein\nProjekt überhaupt?',
      body: 'Das Projekt ist fertig. Andere potenzielle Kunden erfahren nie davon.',
      detail: 'Wenig und schlechte Projektreferenzen',
    },
    {
      title: 'Was würde das\nbei denen kosten?',
      body: 'Kein Ort, keine Maße, keine Fotos. Beim Rückruf musst du erst herausfinden, worum es geht.',
      detail: 'Ort: —　Umfang: —',
    },
    {
      title: "Gibt's die\nüberhaupt noch?",
      body: 'Der Betrieb hat sich weiterentwickelt. Die Webseite sieht noch aus wie damals.',
      detail: 'Letztes Update: 2018',
    },
  ],
  en: [
    {
      title: '“Are they still in business?”',
      body: 'Your business has moved on. Your website still looks the way it used to.',
    },
    {
      title: '“Can you send me a quote?”',
      body: 'No location, dimensions or photos. You have to call back to find out what the job is.',
    },
    {
      title: '“Only the client we did it for ever sees it.”',
      body: 'The job is done. Other potential customers never get to see it.',
    },
  ],
};
