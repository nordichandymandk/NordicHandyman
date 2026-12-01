import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo-schema';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-12-01');

  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: 'weekly' | 'monthly';
  }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/en', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/da', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/en/handyman-copenhagen', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/da/handyman-koebenhavn', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/en/move-out-deposit-copenhagen', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/da/istandsaettelse-flyttesyn-koebenhavn', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/en/office-maintenance-copenhagen', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/da/ejendomsservice-erhverv-koebenhavn', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/en/relocation-partners', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/da/relocation-partnere', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/en/deposit-check', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/da/depositum-tjek', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/dossier/sample', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/partners', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/areas', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/areas/nordhavn-osterbro', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/areas/frederiksberg-indre-by', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/areas/hellerup-gentofte-lyngby', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/areas/valby-carlsberg-byen-vesterbro', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/guides', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/guides/copenhagen-rental-deposit-flyttesyn-checklist', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/guides/concrete-walls-ceiling-lamps-copenhagen', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/guides/handyman-vs-autoriseret-el-vvs-denmark', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/guides/servicefradrag-denmark-expats', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/services/ejendomspleje', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/havepleje', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/flytning', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/services/ambassadeservice', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/kontakt', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/om-os', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'monthly' },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
