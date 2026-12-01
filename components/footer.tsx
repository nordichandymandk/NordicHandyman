'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe, Shield } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-white text-nordic-navy py-28 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block mb-10">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={220}
                height={50}
              />
            </Link>
            <p className="text-slate-500 font-light text-base max-w-md leading-relaxed mb-8">
              {t.footer.about}
            </p>
            <div className="flex gap-6">
              <Link
                href="/partners"
                className="w-11 h-11 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-300"
                aria-label="Relocation Partners"
              >
                <Globe className="w-4 h-4" />
              </Link>
              <Link
                href="/terms"
                className="w-11 h-11 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-300"
                aria-label="Terms and Insurance"
              >
                <Shield className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            <div className="space-y-6">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">
                Navigation
              </h5>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-[0.18em] text-nordic-navy/70">
                <li>
                  <Link href="/#offers" className="hover:text-nordic-gold transition-colors">
                    {lang === 'da' ? 'Pakker & Priser' : 'Packages & Pricing'}
                  </Link>
                </li>
                <li>
                  <Link href="/partners" className="hover:text-nordic-gold transition-colors">
                    {lang === 'da' ? 'Relocation Partnere' : 'Relocation Partners'}
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-nordic-gold transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/om-os" className="hover:text-nordic-gold transition-colors">
                    {lang === 'da' ? 'Om os' : 'About us'}
                  </Link>
                </li>
                <li>
                  <Link href="/kontakt" className="hover:text-nordic-gold transition-colors">
                    {lang === 'da' ? 'Kontakt' : 'Contact'}
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Kontor & CVR' : 'Office & CVR'}
              </h5>
              <p className="text-slate-500 text-sm font-light leading-loose font-sans">
                Strandvejen 100<br />
                2900 Hellerup<br />
                Danmark<br />
                CVR: 45009769
              </p>
            </div>
            <div className="space-y-6 col-span-2 md:col-span-1">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Direkte Kontakt' : 'Direct Contact'}
              </h5>
              <p className="text-slate-500 text-sm font-light leading-loose font-sans">
                <a href="tel:+4571873367" className="hover:text-nordic-gold">
                  +45 71 87 33 67
                </a>
                <br />
                <a href="mailto:kontakt@nordichandyman.dk" className="hover:text-nordic-gold">
                  kontakt@nordichandyman.dk
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-[10px] font-bold uppercase tracking-[0.35em]">
          <p>© 2026 Nordic Handyman. {t.footer.rights}</p>
          <div className="flex gap-10">
            <Link href="/privacy" className="hover:text-nordic-gold transition-colors">
              {lang === 'da' ? 'Privatliv' : 'Privacy'}
            </Link>
            <Link href="/privacy#cookies" className="hover:text-nordic-gold transition-colors">
              Cookies
            </Link>
            <Link href="/terms" className="hover:text-nordic-gold transition-colors">
              {lang === 'da' ? 'Betingelser' : 'Terms'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
