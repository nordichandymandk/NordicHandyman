import type { Metadata } from 'next';
import { HomeView } from '@/components/home-view';

export const metadata: Metadata = {
  title: 'Handyman, Fraflytning & Fast Ejendomsservice i København | Nordic Handyman',
  description:
    'Faste priser på indflytningshjælp (3.900 DKK inkl. moms), istandsættelse før flyttesyn (6.500 DKK inkl. moms) og månedlige serviceaftaler (2.900 DKK/md. ekskl. moms) i Storkøbenhavn.',
  alternates: {
    canonical: '/da',
    languages: {
      'da-DK': '/da',
      'en-DK': '/en',
    },
  },
};

export default function DanishHomePage() {
  return <HomeView forcedLang="da" />;
}
