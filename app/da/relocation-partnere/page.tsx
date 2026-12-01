import type { Metadata } from 'next';
import { PartnersView } from '@/components/partners-view';

export const metadata: Metadata = {
  title: 'Relocation-partnere & Expat Indflytning i København | Nordic Handyman',
  description:
    'Fast tosproget B2B2C-partner til relocation-bureauer og internationale HR-teams i København. 48–72t SLA, før/efter-fotorapporter og 10% partnerhonorar.',
  alternates: {
    canonical: '/da/relocation-partnere',
    languages: {
      'da-DK': '/da/relocation-partnere',
      'en-DK': '/en/relocation-partners',
    },
  },
};

export default function DanishRelocationPartnersPage() {
  return <PartnersView forcedLang="da" />;
}
