import type { Metadata } from 'next';
import { OmOsView } from '@/components/om-os-view';

export const metadata: Metadata = {
  title: 'Om Nordic Handyman | Handyman & Ejendomsservice i København (CVR: 45009769)',
  description:
    'Læs om Nordic Handyman i Storkøbenhavn: dansk og engelsk indflytningshjælp, istandsættelse før flyttesyn, månedlige serviceaftaler og tilknyttet autoriseret el/VVS.',
  alternates: { canonical: '/om-os' },
};

export default function OmOsPage() {
  return <OmOsView />;
}
