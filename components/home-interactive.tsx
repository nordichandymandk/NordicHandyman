'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import {
  PhotoQuoteWidget,
  type IntakePrefillPayload,
} from '@/components/photo-quote-widget';
import { OffersShowcase } from '@/components/offers-showcase';
import { ServiceCoverageSection } from '@/components/service-coverage-section';
import type { Language, OfferType } from '@/lib/offers';
import { translations } from '@/lib/translations';

export function HomeInteractive({ forcedLang }: { forcedLang?: Language }) {
  const [selectedOffer, setSelectedOffer] = useState<OfferType>('move_in');
  const [prefillPayload, setPrefillPayload] = useState<IntakePrefillPayload | null>(null);
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;
  const t = translations[lang];

  return (
    <>
      {/* Above-the-Fold Hero + 3-Step Photo-to-Quote Intake */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 bg-nordic-navy">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/Hero section Cover - Nordic handyman .jpg"
            alt={
              lang === 'da'
                ? 'Nordic Handyman København indflytningshjælp og ejendomsservice'
                : 'Nordic Handyman Copenhagen handyman and property care'
            }
            fill
            priority
            className="object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-nordic-navy/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-nordic-navy/45 lg:via-nordic-navy/15 lg:to-transparent" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 text-white">
              <div className="inline-flex items-center gap-2.5 border border-nordic-gold/40 bg-nordic-navy/60 backdrop-blur-md px-4 py-1.5 mb-6 text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold">
                <Clock className="w-3.5 h-3.5" />
                {lang === 'da'
                  ? 'Storkøbenhavn · Svar på 15 min.'
                  : 'Greater Copenhagen · 15-Min Quote'}
              </div>

              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl mb-6 leading-[1.08] tracking-tight">
                {t.hero.headline}
              </h1>

              <p className="font-inter text-base sm:text-lg font-light mb-8 text-white/85 leading-relaxed">
                {t.hero.subheadlinePrefix}
                <span className="font-medium text-white">
                  {t.hero.subheadlineHighlight}
                </span>
                {t.hero.subheadlineSuffix}
              </p>

              <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-xs text-white/80">
                <div>
                  <div className="font-serif text-xl text-nordic-gold">3.900+ DKK</div>
                  <div className="text-[11px] text-white/85">
                    {lang === 'da'
                      ? 'Indflytningsklar (inkl. moms)'
                      : 'Move-In Ready (incl. VAT)'}
                  </div>
                  <div className="text-[10px] text-white/55">
                    {lang === 'da' ? 'Op til 4 t. / 6 opgaver' : 'Up to 4 hrs / 6 tasks'}
                  </div>
                </div>
                <div>
                  <div className="font-serif text-xl text-nordic-gold">6.500+ DKK</div>
                  <div className="text-[11px] text-white/85">
                    {lang === 'da'
                      ? 'Flyttesyn Prep (inkl. moms)'
                      : 'Move-Out Refresh (incl. VAT)'}
                  </div>
                  <div className="text-[10px] text-white/55">
                    {lang === 'da' ? 'Op til 60 m² / 8 t.' : 'Up to 60 m² / 8 hrs'}
                  </div>
                </div>
                <div>
                  <div className="font-serif text-xl text-nordic-gold">2.900+ DKK/md</div>
                  <div className="text-[11px] text-white/85">
                    {lang === 'da'
                      ? 'Kontoraftale (ekskl. moms)'
                      : 'Office Retainer (excl. VAT)'}
                  </div>
                  <div className="text-[10px] text-white/55">
                    {lang === 'da' ? 'Inkl. 4 t./md. & 48t SLA' : 'Incl. 4 hrs/mo & 48h SLA'}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#offers"
                  className="inline-flex items-center border border-white/30 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  {t.hero.ctaExplore}
                </Link>
                <Link
                  href={lang === 'da' ? '/da/depositum-tjek' : '/en/deposit-check'}
                  className="inline-flex items-center border border-nordic-gold/50 bg-nordic-gold/10 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-nordic-gold hover:bg-nordic-gold hover:text-white transition-colors"
                >
                  {lang === 'da'
                    ? 'Gratis Depositum-Tjek'
                    : 'Free Deposit Risk Check'}
                </Link>
                <Link
                  href={lang === 'da' ? '/da/relocation-partnere' : '/en/relocation-partners'}
                  className="inline-flex items-center border border-white/25 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/90 hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  {lang === 'da'
                    ? 'Relocation-partnere'
                    : 'Relocation Partners'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotoQuoteWidget
                selectedOffer={selectedOffer}
                onSelectOffer={setSelectedOffer}
                forcedLang={forcedLang}
                prefill={prefillPayload}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Flagship Fixed-Price Packages & Retainers */}
      <OffersShowcase onSelectOffer={setSelectedOffer} forcedLang={forcedLang} />

      {/* Three Non-Overlapping Interactive Copenhagen Service Coverage Cards */}
      <ServiceCoverageSection
        forcedLang={forcedLang}
        onPrefillZone={(zone) => {
          setSelectedOffer(zone.offer);
          setPrefillPayload({
            offer: zone.offer,
            postalCode: zone.postalCode,
            description: zone.notePrefix,
            nonce: Date.now(),
          });
        }}
      />
    </>
  );
}
