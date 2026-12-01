import type { Metadata } from 'next';
import {
  HandoverDossierView,
  type HandoverDossierData,
} from '@/components/handover-dossier-view';

export const metadata: Metadata = {
  title: 'Sample Handover-Ready Completion Dossier | Nordic Handyman',
  description:
    'Preview the photo-verified handover dossier and SKAT-compliant labor/materials invoice provided to Copenhagen relocation agencies, HR teams, and landlords.',
  alternates: { canonical: '/dossier/sample' },
};

const SAMPLE_DOSSIER: HandoverDossierData = {
  referenceCode: 'NH-2026-SAMPLE',
  isSample: true,
  propertySummary: 'Move-In Ready & Pre-Inspection Setup — Nordhavn Apartment',
  postalCode: '2150',
  completedAt: '2026-12-01 15:30 CET',
  partnerCode: 'RELO-CPH',
  billingMode: 'b2c_inkl_moms',
  laborDkk: 3950,
  materialsDkk: 600,
  transportDkk: 350,
  totalDkk: 4900,
  servicefradragEligible: false,
  elVvsSignoff:
    'Ceiling pendant hookups connected strictly to existing DK lampeudtag rosettes (no fixed wiring modified).',
  photos: [
    {
      label: 'Living Room Concrete Wall — 65" TV Mount & Cable Neatening',
      beforeUrl: '/images/property-care-carpentry.jpg',
      afterUrl: '/images/ejendomspleje-new.jpg',
      timestamp: '2026-12-01 13:15 → 14:40 CET',
    },
    {
      label: 'Bedroom — Wardrobe Assembly & Wall Anti-Tip Anchoring',
      beforeUrl: '/images/funiture assemby.jpg',
      afterUrl: '/images/property-care-renovation.jpg',
      timestamp: '2026-12-01 14:45 → 15:25 CET',
    },
  ],
  checklist: [
    {
      task: 'Anchored 65" TV bracket into poured concrete wall using Fischer SDS plugs',
      status: 'Completed & level-checked',
      signedBy: 'Lead Tech (NH)',
    },
    {
      task: 'Assembled 2-section IKEA PAX wardrobe & secured anti-tip brackets',
      status: 'Completed & verified',
      signedBy: 'Lead Tech (NH)',
    },
    {
      task: 'Installed 3 ceiling pendant lamps on existing lampeudtag boxes',
      status: 'Tested & operational',
      signedBy: 'Lead Tech (NH)',
    },
  ],
};

export default function SampleDossierPage() {
  return <HandoverDossierView dossier={SAMPLE_DOSSIER} />;
}
