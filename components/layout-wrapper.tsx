'use client';

import { usePathname } from 'next/navigation';
import { CTASection } from '@/components/cta-section';
import { ServiceMap } from '@/components/service-map';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isContactPage = pathname === '/kontakt';

  return (
    <>
      {children}
      {!isContactPage && <CTASection />}
      <ServiceMap />
    </>
  );
}
