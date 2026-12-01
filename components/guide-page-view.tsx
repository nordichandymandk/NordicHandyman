'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/json-ld';
import { useLanguage } from '@/components/language-provider';
import { buildArticleSchema, buildFaqSchema } from '@/lib/seo-schema';
import type { ExpatGuideSpec } from '@/lib/guides-data';

export function GuidePageView({ guide }: { guide: ExpatGuideSpec }) {
  const { lang } = useLanguage();
  const localized = lang === 'da' && guide.da ? guide.da : guide;

  const articleSchema = buildArticleSchema({
    headline: localized.title,
    description: guide.metaDescription,
    url: `/guides/${guide.slug}`,
  });
  const faqSchema = buildFaqSchema(localized.faqs);

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <JsonLd data={[articleSchema, faqSchema]} />

      <div className="max-w-3xl mx-auto">
        <Link
          href="/guides"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-nordic-gold mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {lang === 'da' ? 'Alle guides til København' : 'All Copenhagen Expat Guides'}
        </Link>

        <div className="flex flex-wrap items-center gap-4 text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold mb-4">
          <span>{localized.eyebrow}</span>
          <span className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            {localized.readingTime}
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl text-nordic-navy leading-tight mb-6">
          {localized.title}
        </h1>

        <p className="text-lg text-slate-600 font-light leading-relaxed pb-8 mb-10 border-b border-slate-200">
          {localized.summary}
        </p>

        <div className="space-y-10">
          {localized.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-nordic-navy">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.checklist && (
                <ul className="space-y-2.5 pt-2">
                  {section.checklist.map((item) => (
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
            </section>
          ))}
        </div>

        {/* Guide FAQs */}
        <div className="mt-14 pt-10 border-t border-slate-200">
          <h2 className="font-serif text-2xl text-nordic-navy mb-6">
            {lang === 'da' ? 'Ofte stillede spørgsmål' : 'Common Questions'}
          </h2>
          <div className="space-y-4">
            {localized.faqs.map((faq) => (
              <div key={faq.question} className="bg-slate-50 border border-slate-200 p-5">
                <h3 className="font-serif text-lg text-nordic-navy mb-1.5">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-nordic-navy text-white p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold mb-2">
              Nordic Handyman · CVR: 45009769
            </p>
            <h3 className="font-serif text-2xl">
              {lang === 'da'
                ? 'Brug for et dansk- & engelsktalende hold i København?'
                : 'Need an English & Danish team for your apartment in Copenhagen?'}
            </h3>
          </div>
          <Link href={localized.ctaHref} className="shrink-0">
            <Button className="h-12 px-6 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.2em]">
              {localized.ctaLabel}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
