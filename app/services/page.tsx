import type { Metadata } from 'next';
import { ServicesDirectoryView } from '@/components/services-directory-view';

export const metadata: Metadata = {
  title: 'Pakker, Priser & Ejendomsservice i København | Nordic Handyman',
  description:
    'Se fastprispakker til indflytning (3.900 DKK inkl. moms), istandsættelse før flyttesyn (6.500 DKK inkl. moms) og månedlige erhvervsaftaler (2.900 DKK/md. ekskl. moms).',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return <ServicesDirectoryView />;
}
