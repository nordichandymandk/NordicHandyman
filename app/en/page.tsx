import type { Metadata } from 'next';
import { HomeView } from '@/components/home-view';

export const metadata: Metadata = {
  title: 'English & Danish Handyman and Property Care in Copenhagen | Nordic Handyman',
  description:
    'Fixed-price move-in setups (3,900 DKK incl. VAT), deposit-ready move-out refreshes (6,500 DKK incl. VAT), and monthly maintenance retainers (2,900 DKK/mo excl. VAT) across Greater Copenhagen.',
  alternates: {
    canonical: '/en',
    languages: {
      'en-DK': '/en',
      'da-DK': '/da',
    },
  },
};

export default function EnglishHomePage() {
  return <HomeView forcedLang="en" />;
}
