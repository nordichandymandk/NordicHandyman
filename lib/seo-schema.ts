export const SITE_URL = 'https://www.nordichandyman.dk';

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_URL}/#organization`,
    name: 'Nordic Handyman',
    url: SITE_URL,
    telephone: '+45 71 87 33 67',
    email: 'kontakt@nordichandyman.dk',
    taxID: '45009769',
    vatID: 'DK45009769',
    priceRange: '2400-18000 DKK',
    areaServed: [
      { '@type': 'City', name: 'København' },
      { '@type': 'Place', name: 'Nordhavn' },
      { '@type': 'Place', name: 'Østerbro' },
      { '@type': 'City', name: 'Frederiksberg' },
      { '@type': 'City', name: 'Gentofte' },
      { '@type': 'Place', name: 'Hellerup' },
      { '@type': 'City', name: 'Kongens Lyngby' },
    ],
    availableLanguage: ['da', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Copenhagen Handyman & Property Care Packages',
      itemListElement: [
        {
          '@type': 'Offer',
          name: 'Move-In Ready Package / Indflytningsklar Pakke',
          price: '3900',
          priceCurrency: 'DKK',
          description:
            'Up to 4 hours / 6 mountings or assemblies with standard wall plugs & screws included (inkl. moms).',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '3900',
            priceCurrency: 'DKK',
            valueAddedTaxIncluded: true,
          },
        },
        {
          '@type': 'Offer',
          name: 'Deposit-Back Move-Out Refresh (Flyttesyn)',
          price: '6500',
          priceCurrency: 'DKK',
          description:
            'Base tier 1–2 rooms up to 60 m² / 8 hours: patching, touch-up paint, silicone refresh (inkl. moms).',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '6500',
            priceCurrency: 'DKK',
            valueAddedTaxIncluded: true,
          },
        },
        {
          '@type': 'Offer',
          name: 'Monthly Office & Landlord Care Retainer',
          price: '2900',
          priceCurrency: 'DKK',
          description:
            'B2B monthly maintenance retainer: up to 4 hours/month + 48h SLA + quarterly walkthrough (ekskl. moms).',
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '2900',
            priceCurrency: 'DKK',
            valueAddedTaxIncluded: false,
          },
        },
      ],
    },
  };
}

export function buildServiceOfferSchema(params: {
  name: string;
  description: string;
  url: string;
  priceDkk: string;
  vatIncluded: boolean;
  areaServed?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: params.name,
    description: params.description,
    url: `${SITE_URL}${params.url}`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
      '@type': 'HomeAndConstructionBusiness',
      name: 'Nordic Handyman',
    },
    areaServed: (params.areaServed || ['Copenhagen', 'Frederiksberg', 'Nordhavn', 'Hellerup', 'Lyngby']).map(
      (place) => ({ '@type': 'Place', name: place })
    ),
    offers: {
      '@type': 'Offer',
      price: params.priceDkk,
      priceCurrency: 'DKK',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: params.priceDkk,
        priceCurrency: 'DKK',
        valueAddedTaxIncluded: params.vatIncluded,
      },
    },
  };
}

export function buildFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  datePublished?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    url: `${SITE_URL}${params.url}`,
    datePublished: params.datePublished || '2026-12-01',
    dateModified: '2026-12-01',
    author: {
      '@type': 'Organization',
      name: 'Nordic Handyman',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Nordic Handyman',
      url: SITE_URL,
    },
  };
}
