'use client';

import Link from 'next/link';
import { Building2, Camera, Clock, FileCheck2, Globe, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PartnerOnboardingForm } from '@/components/partner-onboarding-form';
import { JsonLd } from '@/components/json-ld';
import { useLanguage } from '@/components/language-provider';
import { buildServiceOfferSchema } from '@/lib/seo-schema';
import type { Language } from '@/lib/offers';

export function PartnersView({ forcedLang }: { forcedLang?: Language }) {
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;
  const canonicalPath =
    lang === 'da' ? '/da/relocation-partnere' : '/en/relocation-partners';
  const alternatePath =
    lang === 'da' ? '/en/relocation-partners' : '/da/relocation-partnere';

  const schema = buildServiceOfferSchema({
    name:
      lang === 'da'
        ? 'Relocation Partnerprogram (48–72t SLA)'
        : 'Copenhagen Relocation Agency Partner Program (48–72h SLA)',
    description:
      lang === 'da'
        ? 'B2B2C håndværks- & flyttesynpartner til relocation-bureauer og internationale HR-teams i København.'
        : 'B2B2C settling-in and move-out repair partner for Copenhagen relocation agencies and HR desks.',
    url: canonicalPath,
    priceDkk: '3900',
    vatIncluded: true,
  });

  return (
    <div className="min-h-screen bg-white pt-24">
      <JsonLd data={schema} />

      <section className="bg-nordic-navy text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-nordic-gold mb-5">
              <span>
                {lang === 'da'
                  ? 'B2B2C Relocation & Expat Partnerprogram'
                  : 'B2B2C Relocation & Expat Partner Program'}
              </span>
              <span className="text-white/30">·</span>
              <Link href={alternatePath} className="underline text-white/80 hover:text-nordic-gold">
                {lang === 'da' ? 'English version' : 'Dansk version'}
              </Link>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-6">
              {lang === 'da'
                ? 'Din faste tosprogede håndværkspartner til Københavns relocation-bureauer & HR'
                : 'Your Bilingual Settling-In & Flyttesyn Partner for Greater Copenhagen'}
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
              {lang === 'da'
                ? 'Vi hjælper Destination Service Providers (DSPs), internationale HR-afdelinger og tilflyttere omkring Nordhavn, Hellerup, Frederiksberg og Lyngby med fastprispakker, 48–72 timers SLA og fotodokumenteret aflevering.'
                : 'Designed for Copenhagen Destination Service Providers (DSPs), corporate HR desks, and incoming international staff (including Nordhavn/UN City, Frederiksberg, Hellerup & Lyngby). Fixed pricing, 48–72h turnaround, and photo-verified completion reports.'}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-xs">
              <div>
                <div className="font-serif text-2xl text-nordic-gold">48–72h</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Garanteret Move-In / Flyttesyn SLA'
                    : 'Guaranteed Move-In / Move-Out SLA'}
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-nordic-gold">10%</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Partner-henvisningshonorar el. rabatkode'
                    : 'Partner referral fee or client priority code'}
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-nordic-gold">EN / DA</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Faktura til expat-tilskud el. bureau'
                    : 'Settling-in grant or B2B agency billing'}
                </div>
              </div>
            </div>

            <div className="bg-white/10 border border-nordic-gold/40 p-5 space-y-3">
              <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-nordic-gold">
                {lang === 'da'
                  ? 'Nul Bureaukrati · Partnerkode-Prøveforløb'
                  : 'Zero-Red-Tape Partner Priority Code Trial'}
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                {lang === 'da'
                  ? 'Afprøv os på dine næste 2–3 indflytninger uden tung indkøbskontrakt først: få straks en aktiv partnerkode (f.eks. RELO-CPH), garanteret 48t booking-slot og gratis Før/Efter Fotodossier + SKAT-opdelt faktura.'
                  : 'Test us on your next 2–3 arrivals with zero procurement paperwork upfront: get an instant priority partner code (e.g., RELO-CPH), guaranteed 48h slot access, and a complimentary Handover-Ready Photo Dossier + SKAT-split invoice.'}
              </p>
              <Link
                href="/dossier/sample"
                className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-nordic-gold hover:text-white underline underline-offset-4"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                {lang === 'da'
                  ? 'Se Eksempel: Afleveringsdossier & SKAT-Opdelt Faktura'
                  : 'Preview Handover-Ready Dossier & SKAT Split Invoice'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-nordic-navy p-8 shadow-2xl border border-nordic-gold/30">
            <PartnerOnboardingForm forcedLang={lang} />
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-3">
              {lang === 'da' ? 'Sådan fungerer B2B2C-modellen' : 'Built for Relocation Workflows'}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-nordic-navy">
              {lang === 'da'
                ? 'Lavet til internationale tilflyttere, relocation-konsulenter & ejendomsansvarlige'
                : 'Eliminate Trade Delays Between Lease Signing and Move-In'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-slate-200">
              <Clock className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da' ? '48–72t Move-In & Syn SLA' : '48–72h Move-In & Flyttesyn SLA'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Bookes omkring nøgleoverdragelse. Vi sender fast tilbud inden for 15 min. fra fotos og stiller med ét koordineret hold.'
                  : 'Scheduled around key-handover dates. Quotes are issued within 15 minutes from photos and executed in one coordinated visit.'}
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200">
              <Camera className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da' ? 'Fotodokumenteret Rapport' : 'Photo-Verified Handover Reports'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Konsulenten eller udlejer modtager før/efter-fotos ved afslutning — ideelt til dokumentation af flyttesyn og depositum.'
                  : 'Your relocation consultant receives before/after completion photos immediately on sign-off for smooth landlord & deposit records.'}
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200">
              <FileCheck2 className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da' ? 'Tilskuds- & CVR-fakturering' : 'Settling-In Grant & CVR Billing'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Udspecificeret faktura med dansk CVR (45009769), så udgiften nemt godkendes under expat settling-in grants (inkl. moms) eller B2B-aftaler (ekskl. moms).'
                  : 'Clean itemized PDF invoices (CVR: 45009769) ready for expat settling-in grant reimbursement (inkl. moms) or agency billing (ekskl. moms).'}
              </p>
            </div>
          </div>

          <div className="mt-12 bg-white border border-slate-200 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex gap-2 mt-1">
                <Globe className="w-5 h-5 text-nordic-gold" />
                <Building2 className="w-5 h-5 text-nordic-navy" />
                <ShieldCheck className="w-5 h-5 text-nordic-gold" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-nordic-navy">
                  {lang === 'da'
                    ? 'Har du en konkret lejlighed i Nordhavn, Østerbro, Frederiksberg eller Hellerup lige nu?'
                    : 'Have an incoming relocation in Nordhavn, Frederiksberg, Lyngby, or Hellerup today?'}
                </h3>
                <p className="text-sm text-slate-600">
                  {lang === 'da'
                    ? 'Start direkte med 1–4 fotos og evt. partnerkode i vores Photo-to-Quote flow.'
                    : 'Upload 1–4 photos directly in our Photo-to-Quote intake with optional partner code.'}
                </p>
              </div>
            </div>
            <Link href={lang === 'da' ? '/da#quote-intake' : '/en#quote-intake'}>
              <Button className="h-12 px-8 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] shrink-0">
                {lang === 'da' ? 'Gå til Photo-to-Quote' : 'Go to Photo-to-Quote'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
