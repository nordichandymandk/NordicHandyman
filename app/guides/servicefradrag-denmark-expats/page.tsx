import { GuidePageView } from '@/components/guide-page-view';
import { buildGuideMetadata, EXPAT_GUIDES } from '@/lib/guides-data';

const guide = EXPAT_GUIDES['servicefradrag-denmark-expats'];
export const metadata = buildGuideMetadata(guide);

export default function ServicefradragGuidePage() {
  return <GuidePageView guide={guide} />;
}
