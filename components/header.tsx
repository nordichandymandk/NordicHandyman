'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { usePathname } from 'next/navigation';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={220}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <div className="hidden lg:flex items-center gap-10">
              <Link href="/services/ejendomspleje" className={`text-[10px] font-bold tracking-[0.2em] hover:text-nordic-gold transition-colors uppercase ${pathname === '/services/ejendomspleje' ? 'text-nordic-gold' : 'text-nordic-navy'}`}>
                {t.nav.propertyCare}
              </Link>
              <Link href="/services/havepleje" className={`text-[10px] font-bold tracking-[0.2em] hover:text-nordic-gold transition-colors uppercase ${pathname === '/services/havepleje' ? 'text-nordic-gold' : 'text-nordic-navy'}`}>
                {t.nav.gardenPark}
              </Link>
              <Link href="/services/flytning" className={`text-[10px] font-bold tracking-[0.2em] hover:text-nordic-gold transition-colors uppercase ${pathname === '/services/flytning' ? 'text-nordic-gold' : 'text-nordic-navy'}`}>
                {t.nav.moving}
              </Link>
              <Link href="/services/ambassadeservice" className={`text-[10px] font-bold tracking-[0.2em] hover:text-nordic-gold transition-colors uppercase ${pathname === '/services/ambassadeservice' ? 'text-nordic-gold' : 'text-nordic-navy'}`}>
                {t.nav.diplomatic}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLang(lang === 'da' ? 'en' : 'da')}
              className="flex items-center gap-2 text-xs font-bold text-nordic-navy/60 hover:text-nordic-navy transition-colors uppercase tracking-widest"
            >
              <Globe className="w-4 h-4" />
              {lang === 'da' ? 'EN' : 'DA'}
            </button>
            <Link href="/kontakt">
              <Button variant="outline" className="hidden sm:flex border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none px-8 h-12 uppercase tracking-widest text-[10px] font-bold transition-all duration-500">
                {t.nav.requestConsultation}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
