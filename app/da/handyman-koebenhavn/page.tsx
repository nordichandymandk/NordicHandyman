import { SeoLandingPage } from '@/components/seo-landing-page';
import { buildIntentMetadata, INTENT_PAGES } from '@/lib/seo-pages-data';

const spec = INTENT_PAGES.handymanDa;
export const metadata = buildIntentMetadata(spec);

export default function HandymanKoebenhavnPage() {
  return <SeoLandingPage spec={spec} />;
}
