import type { Language } from '@/lib/offers';

export const LOCALIZED_ROUTE_PAIRS: ReadonlyArray<{ da: string; en: string }> = [
  { da: '/da', en: '/en' },
  { da: '/da/handyman-koebenhavn', en: '/en/handyman-copenhagen' },
  {
    da: '/da/istandsaettelse-flyttesyn-koebenhavn',
    en: '/en/move-out-deposit-copenhagen',
  },
  {
    da: '/da/ejendomsservice-erhverv-koebenhavn',
    en: '/en/office-maintenance-copenhagen',
  },
  { da: '/da/relocation-partnere', en: '/en/relocation-partners' },
  { da: '/da/depositum-tjek', en: '/en/deposit-check' },
];

export function isExplicitLocalePath(pathname: string | null | undefined): Language | null {
  if (!pathname) return null;
  if (pathname === '/en' || pathname.startsWith('/en/')) return 'en';
  if (pathname === '/da' || pathname.startsWith('/da/')) return 'da';
  return null;
}

export function getDefaultLangForPath(pathname: string | null | undefined): Language {
  const explicit = isExplicitLocalePath(pathname);
  if (explicit) return explicit;

  if (
    pathname === '/partners' ||
    pathname === '/areas' ||
    pathname?.startsWith('/areas/') ||
    pathname === '/guides' ||
    pathname?.startsWith('/guides/') ||
    pathname?.startsWith('/dossier')
  ) {
    return 'en';
  }

  return 'da';
}

export function getAlternateLocalizedPath(
  pathname: string | null | undefined,
  targetLang: Language
): string | null {
  if (!pathname) return null;
  const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  for (const pair of LOCALIZED_ROUTE_PAIRS) {
    if (clean === pair.da || clean === pair.en) {
      return pair[targetLang];
    }
  }
  return null;
}
