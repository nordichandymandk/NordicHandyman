'use client';

import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { EXPAT_GUIDES } from '@/lib/guides-data';

export function GuidesDirectoryView() {
  const { lang } = useLanguage();
  const guides = Object.values(EXPAT_GUIDES);

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-4 flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5" />
          {lang === 'da' ? 'Praktiske København-Guides' : 'Copenhagen Practical Guides'}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl text-nordic-navy mb-6">
          {lang === 'da'
            ? 'Praktiske Guides til Tilflyttere, Lejere & Kontorer i København'
            : 'Practical Guides for Copenhagen Expats, Tenants & Offices'}
        </h1>
        <p className="text-base text-slate-600 mb-12 max-w-3xl leading-relaxed">
          {lang === 'da'
            ? 'Alt om danske betonvægge, loftlamper i lampeudtag, flyttesyn efter Lejeloven, Servicefradrag 2026 og autoriseret el/VVS.'
            : 'Everything newcomers, relocation consultants, and international staff need to know about Danish apartment walls, ceiling outlets, flyttesyn inspections, Servicefradrag, and licensed trade compliance.'}
        </p>

        <div className="grid gap-6">
          {guides.map((guide) => {
            const localized = lang === 'da' && guide.da ? guide.da : guide;
            return (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="border border-slate-200 p-8 hover:border-nordic-gold transition-colors bg-slate-50/40 block"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold mb-2">
                  <span>{localized.eyebrow}</span>
                  <span className="text-slate-400">{localized.readingTime}</span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl text-nordic-navy mb-3">
                  {localized.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{localized.summary}</p>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-nordic-navy">
                  {lang === 'da' ? 'Læs hele guiden' : 'Read full guide'}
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
