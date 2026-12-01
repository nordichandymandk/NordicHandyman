import { SeoLandingPage } from '@/components/seo-landing-page';
import { buildIntentMetadata, INTENT_PAGES } from '@/lib/seo-pages-data';

const spec = INTENT_PAGES.areaCarlsberg;
export const metadata = buildIntentMetadata(spec);

export default function CarlsbergVesterbroValbyPage() {
  return <SeoLandingPage spec={spec} />;
}
