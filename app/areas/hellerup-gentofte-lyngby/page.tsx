import { SeoLandingPage } from '@/components/seo-landing-page';
import { buildIntentMetadata, INTENT_PAGES } from '@/lib/seo-pages-data';

const spec = INTENT_PAGES.areaHellerup;
export const metadata = buildIntentMetadata(spec);

export default function HellerupGentofteLyngbyPage() {
  return <SeoLandingPage spec={spec} />;
}
