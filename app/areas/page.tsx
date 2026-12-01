import type { Metadata } from 'next';
import { AreasDirectoryView } from '@/components/areas-directory-view';

export const metadata: Metadata = {
  title: 'Copenhagen Service Areas: Nordhavn, Frederiksberg, Hellerup & Lyngby | Nordic Handyman',
  description:
    'Explore local Greater Copenhagen handyman & property care pages covering 2150 Nordhavn, 2100 Østerbro, 2000 Frederiksberg, 1000 Indre By, 2900 Hellerup, 2800 Lyngby & Carlsberg Byen.',
  alternates: { canonical: '/areas' },
};

export default function AreasDirectoryPage() {
  return <AreasDirectoryView />;
}
