'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { OFFER_CATALOG, type OfferType } from '@/lib/offers';

const OFFER_IDS: OfferType[] = ['move_in', 'move_out', 'retainer', 'custom'];

export function ServicesDirectoryView() {
  const { lang, t } = useLanguage();

  const specialtyPillars = [
    {
      slug: 'ejendomspleje',
      image: '/images/ejendomspleje-new.jpg',
      title: t.services.items.propertyCare.name,
      text: t.services.items.propertyCare.text,
    },
    {
      slug: 'havepleje',
      image: '/images/park-havepleje-park.jpg',
      title: t.services.items.gardenPark.name,
      text: t.services.items.gardenPark.text,
    },
    {
      slug: 'flytning',
      image: '/images/moving.webp',
      title: t.services.items.moving.name,
      text: t.services.items.moving.text,
    },
    {
      slug: 'ambassadeservice',
      image: '/images/ambassadeservice-new.jpg',
      title: t.services.items.diplomatic.name,
      text: t.services.items.diplomatic.text,
    },
  ];

  return (
    <div className="min-h-screen bg-white pt-28">
      <section className="py-16 px-4 bg-[#f8fafc] border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.45em] text-nordic-gold font-bold mb-4">
            {lang === 'da' ? 'Pakker, Retainers & Specialer' : 'Packages, Retainers & Trades'}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-nordic-navy mb-6 max-w-4xl leading-tight">
            {lang === 'da'
              ? 'Gennemskuelige fastprisløsninger til boliger, kontorer og udlejere'
              : 'Transparent Fixed-Price Packages & Retainers in Greater Copenhagen'}
          </h1>
          <p className="text-lg text-slate-600 font-light max-w-2xl mb-8">
            {lang === 'da'
              ? 'Start med 1–4 fotos i vores Photo-to-Quote flow og få et skriftligt tilbud på dansk eller engelsk.'
              : 'Start with 1–4 photos in our Photo-to-Quote intake and receive a clear bilingual fixed-price proposal.'}
          </p>
          <Link href="/#quote-intake">
            <Button className="h-12 px-8 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em]">
              {lang === 'da' ? 'Få Photo-to-Quote nu' : 'Get Photo-to-Quote Now'}
            </Button>
          </Link>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {OFFER_IDS.map((id) => {
            const offer = OFFER_CATALOG[id];
            const copy = offer[lang];
            return (
              <div
                key={id}
                className="border border-slate-200 p-8 flex flex-col justify-between bg-white shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold">
                      {copy.badge}
                    </span>
                    <span className="text-sm font-semibold text-nordic-navy">
                      {copy.priceLabel}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl text-nordic-navy mb-2">{copy.name}</h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-nordic-gold mb-2">
                    {copy.vatNote}
                  </p>
                  <p className="text-sm text-slate-500 mb-4">{copy.audience}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{copy.summary}</p>
                  <div className="bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed mb-5">
                    {copy.scopeCap}
                  </div>
                  <ul className="space-y-2 mb-8">
                    {copy.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-nordic-gold shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={`/kontakt?service=${id}`}>
                  <Button
                    variant="outline"
                    className="w-full h-11 border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.25em]"
                  >
                    {lang === 'da' ? 'Anmod om tilbud' : 'Request Quote'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-20 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl text-nordic-navy mb-10">
            {lang === 'da' ? 'Fagområder & Specialer' : 'Specialist Service Pillars'}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialtyPillars.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/services/${pillar.slug}`}
                className="group bg-white border border-slate-200 overflow-hidden hover:border-nordic-gold transition-colors"
              >
                <div className="relative h-48">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-nordic-navy mb-2">{pillar.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
