'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Building2, Check, FileCheck2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { OFFER_CATALOG, type OfferType } from '@/lib/offers';

const FLAGSHIP_OFFERS: OfferType[] = ['move_in', 'move_out', 'retainer'];

export function OffersShowcase({
  onSelectOffer,
  forcedLang,
}: {
  onSelectOffer: (offer: OfferType) => void;
  forcedLang?: 'da' | 'en';
}) {
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;

  const handleChoose = (offerId: OfferType) => {
    onSelectOffer(offerId);
    const el = document.getElementById('quote-intake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="offers" className="py-28 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[11px] uppercase tracking-[0.45em] text-nordic-gold font-bold mb-4">
              {lang === 'da'
                ? 'Faste Pakker & Retainers · Klar Moms & Afgrænsning'
                : 'Fixed-Price Packages & Retainers · Explicit VAT & Scope Caps'}
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy leading-tight">
              {lang === 'da'
                ? 'Tre klare løsninger med faste rammer'
                : 'Three High-Value Offers With Clear Scope Caps'}
            </h3>
          </div>
          <p className="text-sm text-slate-500 max-w-md font-light leading-relaxed">
            {lang === 'da'
              ? 'Alle privatpriser vises inkl. 25% moms (Markedsføringsloven). Erhvervsaftaler vises ekskl. moms. Konkrete time- og opgavegrænser fremgår direkte på hver pakke.'
              : 'All consumer prices explicitly state incl. 25% Danish VAT (inkl. moms). B2B retainers state excl. VAT (ekskl. moms). Every tier specifies exact hours and task caps upfront.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {FLAGSHIP_OFFERS.map((offerId) => {
            const offer = OFFER_CATALOG[offerId];
            const copy = offer[lang];
            return (
              <div
                key={offerId}
                className="group border border-slate-200 bg-white flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-nordic-gold/50 transition-all duration-500"
              >
                <div>
                  <div className="relative h-56 overflow-hidden bg-slate-900">
                    <Image
                      src={offer.image}
                      alt={copy.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy/90 via-nordic-navy/30 to-transparent" />
                    <div className="absolute top-4 left-4 bg-nordic-navy/90 text-nordic-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                      {copy.badge}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-xl font-serif">{copy.priceLabel}</div>
                      <div className="text-[11px] text-white/75">{copy.vatNote}</div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h4 className="font-serif text-2xl text-nordic-navy mb-2">{copy.name}</h4>
                    <p className="text-xs font-semibold uppercase tracking-wider text-nordic-gold mb-4">
                      {copy.audience}
                    </p>
                    <p className="text-sm text-slate-600 font-light leading-relaxed mb-5">
                      {copy.summary}
                    </p>

                    <div className="bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700 leading-relaxed mb-6">
                      <strong className="text-nordic-navy uppercase tracking-wider text-[10px] block mb-1">
                        {lang === 'da' ? 'Inkluderet omfang & loft' : 'Scope Cap & Inclusions'}
                      </strong>
                      {copy.scopeCap}
                    </div>

                    <ul className="space-y-2.5 mb-8">
                      {copy.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-nordic-gold shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-8 pb-8">
                  <Button
                    type="button"
                    onClick={() => handleChoose(offerId)}
                    className="w-full h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] transition-colors flex items-center justify-center gap-2"
                  >
                    {lang === 'da' ? 'Vælg pakke & upload fotos' : 'Select & Start Photo-to-Quote'}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Factual Proof & Relocation Partner Bar */}
        <div className="mt-14 bg-nordic-navy text-white p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-nordic-gold">
              {lang === 'da'
                ? 'Relocation-Bureauer, UN/Expat Tilskud & Kontorer'
                : 'Copenhagen Relocation Agencies (DSPs) & Expat Settling-In Grants'}
            </p>
            <h4 className="font-serif text-2xl md:text-3xl">
              {lang === 'da'
                ? 'Fast B2B2C-partner med 48–72t SLA & fotodokumenteret aflevering'
                : 'Partner With Nordic Handyman for 48–72h Move-In / Flyttesyn Turnaround'}
            </h4>
            <div className="flex flex-wrap gap-6 pt-2 text-xs text-white/80">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-nordic-gold" />
                CVR: 45009769 · {lang === 'da' ? 'Erhvervsansvarsforsikring' : 'Commercial Liability Insured'}
              </span>
              <span className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-nordic-gold" />
                {lang === 'da'
                  ? 'Før/efter-fotodossier + 2026 Servicefradrag (op til 18.300 DKK/voksen) & SKAT-opdelt arbejdsløn/materialer'
                  : 'Handover Photo Dossier + 2026 Servicefradrag (up to 18,300 DKK/adult) & SKAT Labor/Materials Split'}
              </span>
              <span className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-nordic-gold" />
                {lang === 'da'
                  ? '10% partnerhonorar el. prioriteret bookingkode (RELO-CPH)'
                  : '10% partner referral fee or priority booking code (RELO-CPH)'}
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end gap-3">
            <Link href="/partners">
              <Button className="w-full lg:w-auto h-12 px-7 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.25em]">
                {lang === 'da' ? 'Se Partnerprogram & SLA' : 'Explore Partner Program'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/dossier/sample">
              <Button
                variant="outline"
                className="w-full lg:w-auto h-11 px-6 bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.2em]"
              >
                {lang === 'da' ? 'Se Eksempel på Fotodossier' : 'Preview Sample Handover Dossier'}
                <FileCheck2 className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
