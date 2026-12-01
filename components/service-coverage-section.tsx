'use client';

import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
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

  const handlePrefill = (zone: CoverageZoneCard) => {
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
            {lang === 'da' ? 'Serviceområde i Storkøbenhavn' : 'Service Coverage · Greater Copenhagen'}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-nordic-navy leading-tight mb-4">
            {lang === 'da'
              ? 'Tre tydelige zoner — tilpasset bygningstype & postnummer'
              : 'Three Distinct Copenhagen Zones With Local Building Know-How'}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {lang === 'da'
              ? 'Klik på en zone for at se lokale detaljer eller starte Photo-to-Quote med postnummeret udfyldt.'
              : 'Select any zone to view local housing notes or jump straight to Photo-to-Quote with that postal zone pre-filled.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {COVERAGE_ZONES.map((zone) => {
            const copy = zone[lang];
            return (
              <div
                key={zone.id}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between hover:border-nordic-gold transition-colors shadow-sm"
              >
                <div>
                  <span className="inline-block bg-nordic-navy text-nordic-gold text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1 mb-4">
                    {zone.postcodes}
                  </span>
                  <h3 className="font-serif text-2xl text-nordic-navy mb-3">{copy.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {copy.housingNote}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-slate-100">
                  <Button
                    type="button"
                    onClick={() => handlePrefill(zone)}
                    className="flex-1 h-10 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.2em]"
                  >
                    {lang === 'da' ? 'Vælg zone & fotos' : 'Scope This Zone'}
                  </Button>
                  <Link
                    href={zone.areaHref}
                    className="inline-flex items-center gap-1.5 h-10 px-4 border border-slate-200 text-[10px] font-bold uppercase tracking-[0.18em] text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                  >
                    {lang === 'da' ? 'Bydelsguide' : 'Area Guide'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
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
