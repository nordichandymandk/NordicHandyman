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
        <div className="grid md:grid-cols-12 gap-14 mb-16">
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-8">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={220}
                height={50}
              />
            </Link>
            <p className="text-slate-500 font-light text-sm max-w-md leading-relaxed mb-8">
              {t.footer.about}
            </p>
            <div className="flex gap-4">
              <Link
                href="/en/relocation-partners"
                className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-300"
                aria-label="Relocation Partners"
              >
                <Globe className="w-4 h-4" />
              </Link>
              <Link
                href="/terms"
                className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-300"
                aria-label="Terms and Insurance"
              >
                <Shield className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h5 className="text-[11px] uppercase tracking-[0.35em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Ydelser' : 'Services'}
              </h5>
              <ul className="space-y-3 text-xs font-semibold text-nordic-navy/75">
                <li>
                  <Link
                    href={lang === 'da' ? '/da/handyman-koebenhavn' : '/en/handyman-copenhagen'}
                    className="hover:text-nordic-gold"
                  >
                    {lang === 'da' ? 'Handyman København' : 'Handyman Copenhagen'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={
                      lang === 'da'
                        ? '/da/istandsaettelse-flyttesyn-koebenhavn'
                        : '/en/move-out-deposit-copenhagen'
                    }
                    className="hover:text-nordic-gold"
                  >
                    {lang === 'da' ? 'Flyttesyn København' : 'Move-Out Deposit Prep'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={
                      lang === 'da'
                        ? '/da/ejendomsservice-erhverv-koebenhavn'
                        : '/en/office-maintenance-copenhagen'
                    }
                    className="hover:text-nordic-gold"
                  >
                    {lang === 'da' ? 'Ejendomsservice Erhverv' : 'Office & Landlord Retainers'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={lang === 'da' ? '/da/relocation-partnere' : '/en/relocation-partners'}
                    className="hover:text-nordic-gold"
                  >
                    {lang === 'da' ? 'Relocation-Partnere' : 'Relocation Partners'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[11px] uppercase tracking-[0.35em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Områder & Guides' : 'Areas & Guides'}
              </h5>
              <ul className="space-y-3 text-xs font-semibold text-nordic-navy/75">
                <li>
                  <Link href="/areas/nordhavn-osterbro" className="hover:text-nordic-gold">
                    Nordhavn & Østerbro
                  </Link>
                </li>
                <li>
                  <Link href="/areas/frederiksberg-indre-by" className="hover:text-nordic-gold">
                    Frederiksberg & Indre By
                  </Link>
                </li>
                <li>
                  <Link href="/areas/hellerup-gentofte-lyngby" className="hover:text-nordic-gold">
                    Hellerup, Gentofte & Lyngby
                  </Link>
                </li>
                <li>
                  <Link href="/guides" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'København Guides' : 'Copenhagen Expat Guides'}
                  </Link>
                </li>
                <li>
                  <Link href="/guides/servicefradrag-denmark-expats" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'Servicefradrag Guide 2026' : '2026 Servicefradrag Guide'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={lang === 'da' ? '/da/depositum-tjek' : '/en/deposit-check'}
                    className="hover:text-nordic-gold"
                  >
                    {lang === 'da' ? 'Depositum-Tjek Beregner' : 'Deposit-Back Calculator'}
                  </Link>
                </li>
                <li>
                  <Link href="/dossier/sample" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'Eksempel: Afleveringsdossier' : 'Sample Handover Dossier'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h5 className="text-[11px] uppercase tracking-[0.35em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Selskab' : 'Company'}
              </h5>
              <ul className="space-y-3 text-xs font-semibold text-nordic-navy/75">
                <li>
                  <Link href="/om-os" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'Om os' : 'About us'}
                  </Link>
                </li>
                <li>
                  <Link href="/kontakt" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'Kontakt' : 'Contact'}
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-nordic-gold">
                    {lang === 'da' ? 'Alle pakker' : 'All packages'}
                  </Link>
                </li>
              </ul>
              <p className="text-slate-400 text-xs leading-relaxed pt-2">
                Strandvejen 100
                <br />
                2900 Hellerup · CVR: 45009769
              </p>
            </div>

            <div className="space-y-4">
              <h5 className="text-[11px] uppercase tracking-[0.35em] font-bold text-nordic-gold">
                {lang === 'da' ? 'Direkte Kontakt' : 'Direct Contact'}
              </h5>
              <p className="text-slate-500 text-xs leading-loose font-sans">
                <a href="tel:+4571873367" className="hover:text-nordic-gold block">
                  +45 71 87 33 67
                </a>
                <a href="mailto:kontakt@nordichandyman.dk" className="hover:text-nordic-gold block">
                  kontakt@nordichandyman.dk
                </a>
              </p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {lang === 'da'
                  ? 'Dækningsområde: Storkøbenhavn, Nordhavn, Frederiksberg, Hellerup, Gentofte & Lyngby'
                  : 'Service area: Copenhagen, Nordhavn, Frederiksberg, Hellerup, Gentofte & Lyngby'}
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
