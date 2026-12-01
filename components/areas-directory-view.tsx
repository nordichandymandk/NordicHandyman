'use client';

import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { INTENT_PAGES } from '@/lib/seo-pages-data';

const AREA_KEYS = [
  'areaNordhavn',
  'areaFrederiksberg',
  'areaHellerup',
  'areaCarlsberg',
] as const;

export function AreasDirectoryView() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-4 flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" />
          {lang === 'da'
            ? 'Serviceområde · Storkøbenhavn'
            : 'Greater Copenhagen Service Coverage'}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-nordic-navy mb-6">
          {lang === 'da'
            ? 'Lokale Bydelsguider i Storkøbenhavn'
            : 'Copenhagen Neighborhood Handyman & Property Care Hubs'}
        </h1>
        <p className="text-base text-slate-600 mb-12 max-w-3xl leading-relaxed">
          {lang === 'da'
            ? 'Fra armerede betonvægge i Nordhavn og Carlsberg Byen til klassiske pudsvægge på Frederiksberg og villaer i Hellerup, Gentofte & Lyngby — se hvordan vi hjælper i netop dit område.'
            : 'From reinforced concrete walls in Nordhavn and Carlsberg Byen to classic plaster walls in Frederiksberg and multi-level villas in Hellerup, Gentofte & Lyngby—explore how we handle each neighborhood.'}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {AREA_KEYS.map((key) => {
            const spec = INTENT_PAGES[key];
            const content = lang === 'da' && spec.daVariant ? spec.daVariant : spec;
            return (
              <Link
                key={spec.canonicalPath}
                href={spec.canonicalPath}
                className="border border-slate-200 p-8 hover:border-nordic-gold transition-colors flex flex-col justify-between bg-slate-50/40"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold block mb-2">
                    {content.eyebrow}
                  </span>
                  <h2 className="font-serif text-2xl text-nordic-navy mb-3">{content.h1}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{content.subcopy}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nordic-navy">
                  {lang === 'da' ? 'Se bydelsguide' : 'View neighborhood guide'}
                  <ArrowRight className="w-4 h-4 text-nordic-gold" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
