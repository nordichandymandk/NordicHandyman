import { GuidePageView } from '@/components/guide-page-view';
import { buildGuideMetadata, EXPAT_GUIDES } from '@/lib/guides-data';

const guide = EXPAT_GUIDES['handyman-vs-autoriseret-el-vvs-denmark'];
export const metadata = buildGuideMetadata(guide);

export default function LicensedTradesGuidePage() {
  return <GuidePageView guide={guide} />;
}
