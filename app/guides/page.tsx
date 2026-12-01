import type { Metadata } from 'next';
import { GuidesDirectoryView } from '@/components/guides-directory-view';

export const metadata: Metadata = {
  title: 'Copenhagen Expat & Tenant Property Guides | Nordic Handyman',
  description:
    'Practical Danish guides on rental deposit flyttesyn checklists, concrete wall drilling & ceiling lampeudtag hookups, 2026 Servicefradrag rules, and autoriseret el & VVS compliance.',
  alternates: { canonical: '/guides' },
};

export default function GuidesIndexPage() {
  return <GuidesDirectoryView />;
}
