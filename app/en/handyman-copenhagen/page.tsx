import { SeoLandingPage } from '@/components/seo-landing-page';
import { buildIntentMetadata, INTENT_PAGES } from '@/lib/seo-pages-data';

const spec = INTENT_PAGES.handymanEn;
export const metadata = buildIntentMetadata(spec);

export default function HandymanCopenhagenPage() {
  return <SeoLandingPage spec={spec} />;
}
