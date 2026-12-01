import { SeoLandingPage } from '@/components/seo-landing-page';
import { buildIntentMetadata, INTENT_PAGES } from '@/lib/seo-pages-data';

const spec = INTENT_PAGES.moveOutEn;
export const metadata = buildIntentMetadata(spec);

export default function MoveOutDepositCopenhagenPage() {
  return <SeoLandingPage spec={spec} />;
}
