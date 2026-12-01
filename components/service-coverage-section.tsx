'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { CopenhagenCoverageMap } from '@/components/copenhagen-coverage-map';
import type { Language, OfferType } from '@/lib/offers';

export interface CoverageZoneCard {
  id: string;
  postcodes: string;
  prefillPostal: string;
  areaHref: string;
  defaultOffer: OfferType;
  da: {
    title: string;
    housingNote: string;
    prefillNote: string;
  };
  en: {
    title: string;
    housingNote: string;
    prefillNote: string;
  };
}

export const COVERAGE_ZONES: CoverageZoneCard[] = [
  {
    id: 'inner-vesterbro-amager',
    postcodes: '1000–1799, 2300–2450',
    prefillPostal: '1000',
    areaHref: '/areas/valby-carlsberg-byen-vesterbro',
    defaultOffer: 'move_out',
    da: {
      title: 'Indre By, Vesterbro & Amager',
      housingNote:
        'Ældre københavnerlejligheder med pudsede vægge og højt til loftet samt moderne betonbyggerier i Ørestad, Sydhavn & Carlsberg Byen.',
      prefillNote: 'Opgave i Indre By / Vesterbro / Amager: ',
    },
    en: {
      title: 'Indre By, Vesterbro & Amager',
      housingNote:
        'Historic apartment interiors, plaster walls and timber doors alongside concrete developments across Ørestad, Sydhavn & Carlsberg Byen.',
      prefillNote: 'Apartment job in Indre By / Vesterbro / Amager: ',
    },
  },
  {
    id: 'nordhavn-osterbro-frederiksberg',
    postcodes: '2100, 2150, 1800–2000',
    prefillPostal: '2150',
    areaHref: '/areas/nordhavn-osterbro',
    defaultOffer: 'move_in',
    da: {
      title: 'Nordhavn, Østerbro & Frederiksberg',
      housingNote:
        'UN City & internationale tilflytninger med hårde betonlofter/vægge i Nordhavn (2150) samt klassiske Østerbro- og Frederiksberg-lejligheder.',
      prefillNote: 'Indflytning / montering i Nordhavn / Østerbro / Frederiksberg: ',
    },
    en: {
      title: 'Nordhavn, Østerbro & Frederiksberg',
      housingNote:
        'UN City & international relocations with reinforced concrete walls in Nordhavn (2150) plus classic Østerbro & Frederiksberg plaster/brick flats.',
      prefillNote: 'Move-in / handyman job in Nordhavn / Østerbro / Frederiksberg: ',
    },
  },
  {
    id: 'hellerup-gentofte-lyngby',
    postcodes: '2800–2930',
    prefillPostal: '2900',
    areaHref: '/areas/hellerup-gentofte-lyngby',
    defaultOffer: 'retainer',
    da: {
      title: 'Hellerup, Gentofte & Lyngby',
      housingNote:
        'Expat-familievillaer, private udlejere samt kontorer og life-science/tech-korridoren (Novo Nordisk, Novonesis, DTU) i Lyngby & Hellerup.',
      prefillNote: 'Villa / kontoraftale i Hellerup / Gentofte / Lyngby: ',
    },
    en: {
      title: 'Hellerup, Gentofte & Lyngby',
      housingNote:
        'Expat family villas, private landlords, and biotech/office corridors (Novo Nordisk, Novonesis, DTU suburbs) across Lyngby, Gentofte & Hellerup.',
      prefillNote: 'Villa / office property care in Hellerup / Gentofte / Lyngby: ',
    },
  },
];

export function ServiceCoverageSection({
  forcedLang,
  onPrefillZone,
}: {
  forcedLang?: Language;
  onPrefillZone?: (payload: {
    postalCode: string;
    offer: OfferType;
    notePrefix: string;
  }) => void;
}) {
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;
  const [activeZoneId, setActiveZoneId] = useState<string>('nordhavn-osterbro-frederiksberg');

  const handlePrefill = (zone: CoverageZoneCard) => {
    setActiveZoneId(zone.id);
    const copy = zone[lang];
    if (onPrefillZone) {
      onPrefillZone({
        postalCode: zone.prefillPostal,
        offer: zone.defaultOffer,
        notePrefix: copy.prefillNote,
      });
    }
    const el = document.getElementById('quote-intake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="coverage" className="py-24 px-4 bg-[#f8fafc] border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-[11px] uppercase tracking-[0.4em] text-nordic-gold font-bold mb-3 flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5" />
            {lang === 'da'
              ? 'Dækningsområde & Bydelskort · Storkøbenhavn'
              : 'Service Coverage & Districts · Greater Copenhagen'}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-nordic-navy leading-tight mb-4">
            {lang === 'da'
              ? 'Tre faste servicezoner med lokalt bygningskendskab'
              : 'Three Greater Copenhagen Districts With Local Building Know-How'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'da'
              ? 'Vælg et område til venstre eller klik på kortet til højre for at se dækning eller starte Photo-to-Quote med postnummeret udfyldt.'
              : 'Select a district on the left or tap the custom Greater Copenhagen map on the right to jump straight to Photo-to-Quote with that postal zone pre-filled.'}
          </p>
        </div>

        {/* Merged Two-Column Layout: Districts Left + Cookie-Free SVG Map Right */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {COVERAGE_ZONES.map((zone) => {
              const copy = zone[lang];
              const isSelected = activeZoneId === zone.id;
              return (
                <div
                  key={zone.id}
                  onMouseEnter={() => setActiveZoneId(zone.id)}
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`bg-white p-6 flex flex-col justify-between transition-all cursor-pointer shadow-sm border ${
                    isSelected
                      ? 'border-nordic-gold border-l-4 shadow-md'
                      : 'border-slate-200 hover:border-nordic-gold/60'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-block text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 ${
                          isSelected
                            ? 'bg-nordic-navy text-nordic-gold'
                            : 'bg-slate-100 text-nordic-navy'
                        }`}
                      >
                        {zone.postcodes}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                        {lang === 'da' ? '48–72t SLA' : '48–72h SLA'}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-nordic-navy mb-2">
                      {copy.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {copy.housingNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-3 border-t border-slate-100">
                    <Button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrefill(zone);
                      }}
                      className="flex-1 h-9 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.2em]"
                    >
                      {lang === 'da' ? 'Vælg zone & fotos' : 'Scope This Zone'}
                    </Button>
                    <Link
                      href={zone.areaHref}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 h-9 px-3.5 border border-slate-200 text-[10px] font-bold uppercase tracking-[0.18em] text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                    >
                      {lang === 'da' ? 'Bydelsguide' : 'Area Guide'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6">
            <CopenhagenCoverageMap
              zones={COVERAGE_ZONES}
              activeZoneId={activeZoneId}
              onSelectZone={setActiveZoneId}
              onPrefillZone={handlePrefill}
              lang={lang}
            />
          </div>
        </div>

        <p className="mt-8 text-xs sm:text-sm text-slate-600 text-center">
          {lang === 'da'
            ? 'Uden for disse postnumre (f.eks. Bagsværd 2880, Virum 2830, Valby 2500)? Upload fotos — vi dækker hele Storkøbenhavn (1000–2990).'
            : 'Outside these postcodes (e.g., Bagsværd 2880, Virum 2830, Valby 2500)? Upload photos—we cover Greater Copenhagen (1000–2990).'}
        </p>
      </div>
    </section>
  );
}
