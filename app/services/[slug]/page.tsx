import { Metadata } from 'next';
import ServiceClient from '@/components/service-client';
import { translations } from '@/lib/translations';
import { getServiceKey } from '@/lib/service-utils';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const slug = params.slug;
  const serviceKey = getServiceKey(slug);

  if (!serviceKey) return { title: 'Service - Nordic Handyman' };

  const serviceDa = translations.da.services.items[serviceKey as keyof typeof translations.da.services.items];

  return {
    title: `${serviceDa.name} | Nordic Handyman`,
    description: serviceDa.text,
    openGraph: {
      title: `${serviceDa.name} — Tosproget Ejendomspleje i Storkøbenhavn`,
      description: serviceDa.text,
      images: [`/images/${slug}-new.jpg`],
    },
    alternates: {
      languages: {
        'da-DK': `/services/${slug}?lang=da`,
        'en-US': `/services/${slug}?lang=en`,
      },
    },
  };
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  return <ServiceClient slug={params.slug} />;
}
