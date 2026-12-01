'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { usePathname, useRouter } from 'next/navigation';
import { getAlternateLocalizedPath } from '@/lib/i18n-routes';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const handleToggleLanguage = () => {
    const nextLang = lang === 'da' ? 'en' : 'da';
    setLang(nextLang);
    const alternatePath = getAlternateLocalizedPath(pathname, nextLang);
    if (alternatePath && alternatePath !== pathname) {
      router.push(alternatePath);
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-5 xl:gap-8">
            <Link href="/" className="flex items-center shrink-0">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={220}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <div className="hidden lg:flex items-center gap-4 xl:gap-6 whitespace-nowrap">
              <Link
                href={lang === 'da' ? '/da/handyman-koebenhavn' : '/en/handyman-copenhagen'}
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.includes('handyman') ? 'text-nordic-gold' : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Indflytning' : 'Move-In Setup'}
              </Link>
              <Link
                href={
                  lang === 'da'
                    ? '/da/istandsaettelse-flyttesyn-koebenhavn'
                    : '/en/move-out-deposit-copenhagen'
                }
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.includes('flyttesyn') || pathname?.includes('move-out')
                    ? 'text-nordic-gold'
                    : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Flyttesyn' : 'Move-Out'}
              </Link>
              <Link
                href={
                  lang === 'da'
                    ? '/da/ejendomsservice-erhverv-koebenhavn'
                    : '/en/office-maintenance-copenhagen'
                }
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.includes('erhverv') || pathname?.includes('office')
                    ? 'text-nordic-gold'
                    : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Erhverv' : 'Office Retainers'}
              </Link>
              <Link
                href="/areas"
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.startsWith('/areas') ? 'text-nordic-gold' : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Områder' : 'Areas'}
              </Link>
              <Link
                href={lang === 'da' ? '/da/depositum-tjek' : '/en/deposit-check'}
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.includes('deposit') ? 'text-nordic-gold' : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Depositum-Tjek' : 'Deposit Check'}
              </Link>
              <Link
                href="/guides"
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.startsWith('/guides') ? 'text-nordic-gold' : 'text-nordic-navy'
                }`}
              >
                Guides
              </Link>
              <Link
                href={lang === 'da' ? '/da/relocation-partnere' : '/en/relocation-partners'}
                className={`text-[10px] font-bold tracking-[0.18em] hover:text-nordic-gold transition-colors uppercase ${
                  pathname?.includes('relocation') || pathname === '/partners'
                    ? 'text-nordic-gold'
                    : 'text-nordic-navy'
                }`}
              >
                {lang === 'da' ? 'Partnere' : 'Partners'}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleToggleLanguage}
              className="flex items-center gap-2 text-xs font-bold text-nordic-navy/70 hover:text-nordic-navy transition-colors uppercase tracking-widest"
            >
              <Globe className="w-4 h-4" />
              {lang === 'da' ? 'EN' : 'DA'}
            </button>
            <Link href="/#quote-intake">
              <Button
                variant="outline"
                className="hidden sm:flex border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none px-6 h-11 uppercase tracking-widest text-[10px] font-bold transition-all duration-500"
              >
                {t.nav.requestConsultation}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
