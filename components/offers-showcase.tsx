'use client';

import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { OFFER_CATALOG, type OfferType } from '@/lib/offers';

const FLAGSHIP_OFFERS: OfferType[] = ['move_in', 'move_out', 'retainer'];

export function OffersShowcase({
  onSelectOffer,
}: {
  onSelectOffer: (offer: OfferType) => void;
}) {
  const { lang } = useLanguage();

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
              {lang === 'da' ? 'Faste Pakker & Retainers' : 'Fixed-Price Packages & Retainers'}
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy leading-tight">
              {lang === 'da'
                ? 'Tre klare løsninger — ingen uigennemsigtige timepriser'
                : 'Three High-Value Offers — Zero Hourly Guesswork'}
            </h3>
          </div>
          <p className="text-sm text-slate-500 max-w-md font-light leading-relaxed">
            {lang === 'da'
              ? 'Skabt til internationale medarbejdere, relocation-bureauer, privatklinikker, kontorer og udlejere i Storkøbenhavn.'
              : 'Built for relocating staff, relocation agencies, boutique offices, clinics, and private landlords across Greater Copenhagen.'}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy/85 via-nordic-navy/25 to-transparent" />
                    <div className="absolute top-4 left-4 bg-nordic-navy/90 text-nordic-gold px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em]">
                      {copy.badge}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="text-xl font-serif">{copy.priceLabel}</div>
                    </div>
                  </div>

                  <div className="p-8">
                    <h4 className="font-serif text-2xl text-nordic-navy mb-2">{copy.name}</h4>
                    <p className="text-xs font-semibold uppercase tracking-wider text-nordic-gold mb-4">
                      {copy.audience}
                    </p>
                    <p className="text-sm text-slate-600 font-light leading-relaxed mb-6">
                      {copy.summary}
                    </p>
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
      </div>
    </section>
  );
}
