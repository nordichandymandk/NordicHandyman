'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';
import { PhotoQuoteWidget } from '@/components/photo-quote-widget';
import { OffersShowcase } from '@/components/offers-showcase';
import type { OfferType } from '@/lib/offers';
import {
  Briefcase,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Shield,
  Sparkles,
  UserCheck,
} from 'lucide-react';

export default function Home() {
  const [selectedOffer, setSelectedOffer] = useState<OfferType>('move_in');
  const { lang, t } = useLanguage();

  const luxuryServices = [
    {
      slug: 'ejendomspleje',
      image: '/images/ejendomspleje-new.jpg',
      data: t.services.items.propertyCare,
    },
    {
      slug: 'havepleje',
      image: '/images/park-havepleje-park.jpg',
      data: t.services.items.gardenPark,
    },
    {
      slug: 'flytning',
      image: '/images/moving.webp',
      data: t.services.items.moving,
    },
    {
      slug: 'ambassadeservice',
      image: '/images/ambassadeservice-new.jpg',
      data: t.services.items.diplomatic,
    },
  ];

  const triageSteps =
    lang === 'da'
      ? [
          {
            number: '01',
            icon: Camera,
            title: 'Upload 1–4 fotos',
            text: 'Vælg pakke eller aftale, tilføj dit postnummer (2100, 2900, 1000...) og upload fotos med en kort note på dansk eller engelsk.',
          },
          {
            number: '02',
            icon: ClipboardCheck,
            title: 'Fastpris-vurdering på 15 min.',
            text: 'Vi gennemgår omfang, materialer og tjekker automatisk om opgaven kræver autoriseret el/VVS — og godkender dit faste tilbud.',
          },
          {
            number: '03',
            icon: CheckCircle2,
            title: 'Én koordineret udførelse',
            text: 'Vores tosprogede kvalitetssikrede hold møder som aftalt med alle beslag og materialer — med klar faktura til privat, relocation eller B2B.',
          },
        ]
      : [
          {
            number: '01',
            icon: Camera,
            title: 'Upload 1–4 Photos',
            text: 'Pick your package or retainer, enter your postal code (2100, 2900, 1000...), and attach photos with a brief note in English or Danish.',
          },
          {
            number: '02',
            icon: ClipboardCheck,
            title: '15-Min Fixed-Price Scope',
            text: 'We break down tasks, hardware, and Danish autoriseret el/VVS compliance checks, then approve and send a clear fixed-price offer.',
          },
          {
            number: '03',
            icon: CheckCircle2,
            title: 'One Bilingual Visit or Retainer',
            text: 'Our vetted trade team arrives on time with hardware ready and delivers clean residential, relocation-agency, or B2B invoicing.',
          },
        ];

  return (
    <div className="min-h-screen bg-white">
      {/* Above-the-Fold Hero + 3-Step Photo-to-Quote Intake */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16 bg-nordic-navy">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/Hero section Cover - Nordic handyman .jpg"
            alt="Nordic Handyman Greater Copenhagen property care"
            fill
            priority
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nordic-navy via-nordic-navy/85 to-nordic-navy/65" />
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

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#offers"
                  className="inline-flex items-center border border-white/30 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-white hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  {t.hero.ctaExplore}
                </Link>
                <Link
                  href="/partners"
                  className="inline-flex items-center border border-nordic-gold/50 bg-nordic-gold/10 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold hover:bg-nordic-gold hover:text-white transition-colors"
                >
                  {lang === 'da' ? 'Relocation-partnere (48–72t SLA)' : 'Relocation Partners (48–72h SLA)'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PhotoQuoteWidget
                selectedOffer={selectedOffer}
                onSelectOffer={setSelectedOffer}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance Banner */}
      <section className="bg-nordic-navy py-10 px-4 border-y border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-10 lg:justify-between items-center text-white/90 uppercase tracking-[0.25em] text-[10px] font-bold">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.pet}</span>
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.vat}</span>
          </div>
          <div className="flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.insurance}</span>
          </div>
        </div>
      </section>

      {/* Three Flagship Fixed-Price Packages & Retainers */}
      <OffersShowcase onSelectOffer={setSelectedOffer} />

      {/* Photo-to-Quote 3-Step Workflow */}
      <section id="process" className="py-24 px-4 bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[11px] uppercase tracking-[0.45em] text-nordic-gold font-bold mb-4">
              {lang === 'da' ? 'Sådan fungerer det' : 'Photo-to-Quote Workflow'}
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy leading-tight">
              {lang === 'da'
                ? 'Fra fotos til fastpristilbud på 15 minutter'
                : 'From Photos to Fixed-Price Quote in 15 Minutes'}
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {triageSteps.map((item) => (
              <div
                key={item.number}
                className="bg-white p-8 border border-slate-200 shadow-sm relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <item.icon className="w-7 h-7 text-nordic-gold" />
                  <span className="font-serif text-3xl text-nordic-navy/15 italic">
                    {item.number}
                  </span>
                </div>
                <h4 className="font-serif text-2xl text-nordic-navy mb-3">{item.title}</h4>
                <p className="text-sm text-slate-600 font-light leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialist Craft Pillars */}
      <section id="services" className="py-28 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-[0.4em] text-nordic-gold font-bold mb-4">
                {t.services.title}
              </h2>
              <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy">
                {t.services.subtitle}
              </h3>
            </div>
            <Link
              href="/services"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-navy border-b border-nordic-gold/40 pb-2 hover:border-nordic-gold transition-all duration-500"
            >
              {t.services.viewAll}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {luxuryServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative block overflow-hidden bg-slate-950 aspect-[3/4] shadow-2xl"
              >
                <Image
                  src={service.image}
                  alt={service.data.name}
                  fill
                  className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1500ms] ease-out opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy via-nordic-navy/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-1000 ease-out">
                  <div className="w-10 h-px bg-nordic-gold mb-6 group-hover:w-20 transition-all duration-1000" />
                  <h4 className="font-playfair text-2xl text-white mb-4 leading-tight">
                    {service.data.name}
                  </h4>
                  <p className="text-white/0 group-hover:text-white/90 font-inter font-light leading-relaxed text-xs tracking-wide transition-all duration-1000 delay-100 max-h-0 group-hover:max-h-32 overflow-hidden">
                    {service.data.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Expats, Relocation Teams & Offices Choose Us */}
      <section className="py-28 px-4 bg-[#fcfcfc] relative overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-6">
              {t.values.title}
            </h2>
            <h3 className="font-playfair text-4xl md:text-6xl text-nordic-navy max-w-4xl leading-tight">
              {t.values.subtitle}
            </h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            <div className="group">
              <div className="mb-8 relative">
                <Shield className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.discretion.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.discretion.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-8 relative">
                <Sparkles className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.quality.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.quality.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-8 relative">
                <UserCheck className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.contact.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.contact.text}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
