'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { PhotoQuoteWidget } from '@/components/photo-quote-widget';
import { JsonLd } from '@/components/json-ld';
import { useLanguage } from '@/components/language-provider';
import {
  buildFaqSchema,
  buildServiceOfferSchema,
  type FaqEntry,
} from '@/lib/seo-schema';
import { OFFER_CATALOG, type Language, type OfferType } from '@/lib/offers';

export interface SeoIntentLocalizedContent {
  eyebrow: string;
  h1: string;
  subcopy: string;
  sections: Array<{
    heading: string;
    body: string[];
    bullets?: string[];
  }>;
  faqs: FaqEntry[];
  relatedLinks: Array<{ href: string; label: string }>;
}

export interface SeoIntentPageSpec extends SeoIntentLocalizedContent {
  lang: Language;
  canonicalPath: string;
  alternateDaPath: string;
  alternateEnPath: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  initialOffer: OfferType;
  initialPostalCode?: string;
  priceDkkForSchema: string;
  vatIncludedForSchema: boolean;
  areaServed?: string[];
  daVariant?: SeoIntentLocalizedContent;
}

export function SeoLandingPage({ spec }: { spec: SeoIntentPageSpec }) {
  const { lang: contextLang } = useLanguage();
  const activeLang: Language = spec.daVariant ? contextLang : spec.lang;
  const content: SeoIntentLocalizedContent =
    activeLang === 'da' && spec.daVariant ? spec.daVariant : spec;

  const offer = OFFER_CATALOG[spec.initialOffer];
  const offerCopy = offer[activeLang];
  const hasSeparateAlternateRoute = spec.alternateDaPath !== spec.alternateEnPath;

  const serviceSchema = buildServiceOfferSchema({
    name: spec.h1,
    description: spec.metaDescription,
    url: spec.canonicalPath,
    priceDkk: spec.priceDkkForSchema,
    vatIncluded: spec.vatIncludedForSchema,
    areaServed: spec.areaServed,
  });
  const faqSchema = buildFaqSchema(content.faqs);

  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={[serviceSchema, faqSchema]} />

      {/* Hero with Leaf Interactive Intake */}
      <section className="relative pt-28 pb-16 bg-nordic-navy text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={spec.heroImage}
            alt={content.h1}
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-nordic-navy via-nordic-navy/90 to-nordic-navy/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-nordic-gold">
              <span>{content.eyebrow}</span>
              {hasSeparateAlternateRoute && (
                <>
                  <span className="text-white/30">·</span>
                  <Link
                    href={spec.lang === 'da' ? spec.alternateEnPath : spec.alternateDaPath}
                    className="underline text-white/80 hover:text-nordic-gold"
                  >
                    {spec.lang === 'da' ? 'English version' : 'Dansk version'}
                  </Link>
                </>
              )}
            </div>

            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
              {content.h1}
            </h1>

            <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed">
              {content.subcopy}
            </p>

            <div className="bg-white/10 border border-white/15 p-5 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif text-xl text-nordic-gold">
                  {offerCopy.priceLabel}
                </span>
                <span className="text-white/75">{offerCopy.vatNote}</span>
              </div>
              <p className="text-white/80 leading-relaxed">{offerCopy.scopeCap}</p>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 text-xs text-white/80">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-nordic-gold" />
                CVR: 45009769 · {activeLang === 'da' ? 'Erhvervsansvarsforsikring' : 'Liability Insured'}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-nordic-gold" />
                {activeLang === 'da'
                  ? 'København · Nordhavn · Frederiksberg · Hellerup · Lyngby'
                  : 'Copenhagen · Nordhavn · Frederiksberg · Hellerup · Lyngby'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PhotoQuoteWidget
              initialOffer={spec.initialOffer}
              initialPostalCode={spec.initialPostalCode}
              forcedLang={activeLang}
            />
          </div>
        </div>
      </section>

      {/* Technical & Local Content */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto space-y-14">
          {content.sections.map((section) => (
            <article key={section.heading} className="space-y-4">
              <h2 className="font-serif text-3xl text-nordic-navy">{section.heading}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="text-base text-slate-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="grid sm:grid-cols-2 gap-3 pt-2">
                  {section.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-nordic-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl text-nordic-navy mb-8">
            {activeLang === 'da' ? 'Ofte stillede spørgsmål' : 'Frequently Asked Questions'}
          </h2>
          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div key={faq.question} className="bg-white border border-slate-200 p-6">
                <h3 className="font-serif text-xl text-nordic-navy mb-2">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Guides & Area Hubs */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-[11px] uppercase tracking-[0.35em] font-bold text-nordic-gold mb-6">
            {activeLang === 'da'
              ? 'Relevante sider & lokalguides'
              : 'Related Copenhagen Guides & Local Pages'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {content.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between border border-slate-200 p-4 text-sm font-semibold text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
              >
                <span>{link.label}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
