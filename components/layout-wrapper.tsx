'use client';

import { usePathname } from 'next/navigation';
import { CTASection } from '@/components/cta-section';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hideClosingCta = pathname === '/kontakt' || pathname?.startsWith('/dossier');

  return (
    <>
      {children}
      {!hideClosingCta && <CTASection />}
    </>
  );
}
