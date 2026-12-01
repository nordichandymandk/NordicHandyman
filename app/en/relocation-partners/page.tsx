import type { Metadata } from 'next';
import { PartnersView } from '@/components/partners-view';

export const metadata: Metadata = {
  title: 'Relocation Partners & Expat Settling-In Copenhagen | Nordic Handyman',
  description:
    'B2B2C settling-in and flyttesyn handyman partner for Copenhagen relocation agencies (DSPs) and HR teams. 48–72h SLA, photo-verified handover reports, and 10% partner referral tracking.',
  alternates: {
    canonical: '/en/relocation-partners',
    languages: {
      'en-DK': '/en/relocation-partners',
      'da-DK': '/da/relocation-partnere',
    },
  },
};

export default function EnglishRelocationPartnersPage() {
  return <PartnersView forcedLang="en" />;
}
