import { absoluteUrl, organizationSchema, websiteSchema, type Locale } from './siteMetadata';

interface PageMetadata {
  locale: Locale;
  canonical: string;
  title: string;
  description: string;
  service: boolean;
  about: boolean;
  caseStudy: boolean;
  image?: string;
}
export function agencySchema({
  locale,
  canonical,
  title,
  description,
  service,
  about,
  caseStudy,
  image,
}: PageMetadata) {
  const name = title.split(' | ')[0];
  return [
    organizationSchema(),
    websiteSchema(locale),
    {
      '@context': 'https://schema.org',
      '@type': service ? 'Service' : about ? 'AboutPage' : caseStudy ? 'Article' : 'CollectionPage',
      '@id': `${canonical}#${service ? 'service' : 'webpage'}`,
      name,
      description,
      url: canonical,
      ...(about
        ? {
            mainEntity: {
              '@type': 'Person',
              '@id': absoluteUrl('/de/ueber-uns/#marlon'),
              name: 'Marlon Dietrich',
              jobTitle: locale === 'de' ? 'Inhaber von VibePerform' : 'Owner of VibePerform',
              url: canonical,
              ...(image ? { image: absoluteUrl(image) } : {}),
            },
          }
        : {}),
      ...(service
        ? { provider: { '@id': absoluteUrl('/#organization') } }
        : { inLanguage: locale }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: locale === 'de' ? 'Startseite' : 'Home',
          item: absoluteUrl(`/${locale}/`),
        },
        ...(service
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: locale === 'de' ? 'Leistungen' : 'Services',
                item: absoluteUrl(locale === 'de' ? '/de/leistungen/' : '/en/services/'),
              },
            ]
          : []),
        {
          '@type': 'ListItem',
          position: service ? 3 : 2,
          name,
          item: canonical,
        },
      ],
    },
  ];
}
