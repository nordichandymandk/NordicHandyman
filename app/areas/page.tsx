import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { INTENT_PAGES } from '@/lib/seo-pages-data';

export const metadata: Metadata = {
  title: 'Copenhagen Service Areas: Nordhavn, Frederiksberg, Hellerup & Lyngby | Nordic Handyman',
  description:
    'Explore local Greater Copenhagen handyman & property care pages covering 2150 Nordhavn, 2100 Østerbro, 2000 Frederiksberg, 1000 Indre By, 2900 Hellerup, 2800 Lyngby & Carlsberg Byen.',
  alternates: { canonical: '/areas' },
};

const AREA_KEYS = [
  'areaNordhavn',
  'areaFrederiksberg',
  'areaHellerup',
  'areaCarlsberg',
] as const;

export default function AreasDirectoryPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-4 flex items-center gap-2">
          <MapPin className="w-3.5 h-3.5" />
          Greater Copenhagen Service Coverage
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-nordic-navy mb-6">
          Copenhagen Neighborhood Handyman & Property Care Hubs
        </h1>
        <p className="text-base text-slate-600 mb-12 max-w-3xl leading-relaxed">
          From reinforced concrete walls in Nordhavn and Carlsberg Byen to classic plaster walls in Frederiksberg and multi-level villas in Hellerup, Gentofte & Lyngby—explore how we handle each neighborhood.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {AREA_KEYS.map((key) => {
            const spec = INTENT_PAGES[key];
            return (
              <Link
                key={spec.canonicalPath}
                href={spec.canonicalPath}
                className="border border-slate-200 p-8 hover:border-nordic-gold transition-colors flex flex-col justify-between bg-slate-50/40"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold block mb-2">
                    {spec.eyebrow}
                  </span>
                  <h2 className="font-serif text-2xl text-nordic-navy mb-3">{spec.h1}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{spec.subcopy}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nordic-navy">
                  View neighborhood guide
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
