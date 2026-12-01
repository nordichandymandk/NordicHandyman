import type { Metadata } from 'next';
import { PartnersView } from '@/components/partners-view';

export const metadata: Metadata = {
  title: 'Relocation Agency Partner Program Copenhagen | Nordic Handyman',
  description:
    'B2B2C handyman & flyttesyn partner for Copenhagen Destination Service Providers, international HR desks, and expats.',
  alternates: {
    canonical: '/en/relocation-partners',
    languages: {
      'en-DK': '/en/relocation-partners',
      'da-DK': '/da/relocation-partnere',
    },
  },
};

export default function PartnersPage() {
  return <PartnersView lang="en" />;
}
