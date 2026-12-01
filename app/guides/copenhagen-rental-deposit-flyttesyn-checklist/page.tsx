import { GuidePageView } from '@/components/guide-page-view';
import { buildGuideMetadata, EXPAT_GUIDES } from '@/lib/guides-data';

const guide = EXPAT_GUIDES['copenhagen-rental-deposit-flyttesyn-checklist'];
export const metadata = buildGuideMetadata(guide);

export default function FlyttesynGuidePage() {
  return <GuidePageView guide={guide} />;
}
