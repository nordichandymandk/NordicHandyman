'use client';

import { CheckCircle2, FileCheck2, Printer, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';

export interface DossierPhotoItem {
  label: string;
  beforeUrl: string;
  afterUrl: string;
  timestamp: string;
}

export interface DossierTaskItem {
  task: string;
  status: string;
  signedBy: string;
}

export interface HandoverDossierData {
  referenceCode: string;
  isSample: boolean;
  propertySummary: string;
  postalCode: string;
  completedAt: string;
  partnerCode?: string;
  eanNumber?: string;
  billingMode: 'b2c_inkl_moms' | 'b2b_ekskl_moms';
  laborDkk: number;
  materialsDkk: number;
  transportDkk: number;
  totalDkk: number;
  servicefradragEligible: boolean;
  elVvsSignoff?: string;
  photos: DossierPhotoItem[];
  checklist: DossierTaskItem[];
}

export function HandoverDossierView({ dossier }: { dossier: HandoverDossierData }) {
  const { lang } = useLanguage();

  const vatLabel =
    dossier.billingMode === 'b2b_ekskl_moms'
      ? lang === 'da'
        ? 'ekskl. moms'
        : 'ekskl. moms (excl. VAT)'
      : lang === 'da'
      ? 'inkl. moms (25%)'
      : 'inkl. moms (incl. 25% VAT)';

  const propertySummary =
    dossier.isSample && lang === 'da'
      ? 'Indflytningsklar Pakke & Forhåndstjek — Nordhavn Lejlighed'
      : dossier.propertySummary;

  const photos =
    dossier.isSample && lang === 'da'
      ? [
          {
            ...dossier.photos[0],
            label: 'Stue Betonvæg — 65" TV-beslag & pæn kabelføring',
          },
          {
            ...dossier.photos[1],
            label: 'Soveværelse — PAX-samling & vægfastgørelse',
          },
        ]
      : dossier.photos;

  const checklist =
    dossier.isSample && lang === 'da'
      ? [
          {
            task: 'Fastgjort 65" TV-beslag i jernbeton med Fischer SDS-plugs',
            status: 'Udført & vater-tjekket',
            signedBy: 'Tekniker (NH)',
          },
          {
            task: 'Samlet 2-fags IKEA PAX garderobeskab og sikret mod væg',
            status: 'Udført & godkendt',
            signedBy: 'Tekniker (NH)',
          },
          {
            task: 'Tilsluttet 3 loftlamper i eksisterende lampeudtag',
            status: 'Afprøvet & i drift',
            signedBy: 'Tekniker (NH)',
          },
        ]
      : dossier.checklist;

  const elVvsText =
    dossier.isSample && lang === 'da'
      ? 'Loftlamper tilsluttet udelukkende i eksisterende DK lampeudtag (ingen ændringer i faste el-installationer).'
      : dossier.elVvsSignoff ||
        (lang === 'da'
          ? 'Intet autorisationskrævende fast el- eller skjult VVS-arbejde på denne opgave.'
          : 'No licensed electrical rewiring or concealed VVS plumbing work required on this engagement.');

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-24 px-4 print:bg-white print:pt-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 shadow-xl p-8 sm:p-12 print:shadow-none print:border-0">
        {dossier.isSample && (
          <div className="mb-6 bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 font-medium">
            {lang === 'da'
              ? 'EKSEMPEL PÅ AFLEVERINGSDOSSIER — Illustrativ dokumentationspakke med før/efter-fotos og SKAT-opdelt faktura, der deles med relocation-bureauer, HR-teams og udlejere efter udført opgave.'
              : 'SAMPLE HANDOVER-READY COMPLETION DOSSIER — Illustrative deliverable showing the exact photo-verified report and SKAT-split invoice shared with relocation agencies, HR teams, and landlords after job sign-off.'}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-nordic-gold mb-2 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" />
              {lang === 'da'
                ? 'Fotodokumenteret Afleveringsdossier'
                : 'Handover-Ready Completion Dossier'}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-nordic-navy mb-2">
              {dossier.referenceCode}
            </h1>
            <p className="text-sm text-slate-600">
              {propertySummary} · {lang === 'da' ? 'Postnummer' : 'Postal Code'} {dossier.postalCode} ·{' '}
              {lang === 'da' ? 'Afsluttet' : 'Completed'} {dossier.completedAt}
            </p>
            {dossier.partnerCode && (
              <p className="text-xs font-semibold text-nordic-navy mt-1">
                {lang === 'da' ? 'Partner-prioritetskode:' : 'Partner Priority Code:'}{' '}
                {dossier.partnerCode}
              </p>
            )}
          </div>

          <div className="text-left sm:text-right space-y-2">
            <div className="text-xs text-slate-500">
              <strong className="text-nordic-navy block">Nordic Handyman</strong>
              CVR: 45009769 · kontakt@nordichandyman.dk
              {dossier.eanNumber && <span className="block">EAN: {dossier.eanNumber}</span>}
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => window.print()}
              className="print:hidden rounded-none border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white text-[10px] font-bold uppercase tracking-widest h-9 px-4"
            >
              <Printer className="w-3.5 h-3.5 mr-2" />
              {lang === 'da' ? 'Udskriv / Gem PDF' : 'Print / Save PDF'}
            </Button>
          </div>
        </div>

        {/* Before & After Photos */}
        <section className="py-8 border-b border-slate-200">
          <h2 className="font-serif text-2xl text-nordic-navy mb-5">
            {lang === 'da'
              ? '1. Datostemplet Før- & Efterdokumentation'
              : '1. Timestamped Before & After Documentation'}
          </h2>
          <div className="space-y-6">
            {photos.map((item) => (
              <div key={item.label} className="border border-slate-200 p-4 bg-slate-50/40">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <strong className="text-sm text-nordic-navy">{item.label}</strong>
                  <span className="text-[11px] font-mono text-slate-500">{item.timestamp}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1.5">
                      {lang === 'da' ? 'Før' : 'Before'}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.beforeUrl}
                      alt={`${item.label} ${lang === 'da' ? 'før' : 'before'}`}
                      className="w-full h-48 object-cover border border-slate-200"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 block mb-1.5">
                      {lang === 'da' ? 'Efter (Klar til aflevering)' : 'After (Handover Ready)'}
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.afterUrl}
                      alt={`${item.label} ${lang === 'da' ? 'efter' : 'after'}`}
                      className="w-full h-48 object-cover border border-slate-200"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Signed Task Checklist */}
        <section className="py-8 border-b border-slate-200">
          <h2 className="font-serif text-2xl text-nordic-navy mb-5">
            {lang === 'da'
              ? '2. Signeret Tjekliste Over Udført Arbejde'
              : '2. Signed Task Completion Checklist'}
          </h2>
          <div className="space-y-2.5">
            {checklist.map((row) => (
              <div
                key={row.task}
                className="flex flex-wrap items-center justify-between gap-3 border border-slate-200 p-3.5 text-sm"
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-nordic-navy font-medium">{row.task}</span>
                </div>
                <span className="text-xs text-slate-500">
                  {row.status} · {row.signedBy}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* SKAT-Compliant Labor vs. Materials Invoice Split */}
        <section className="py-8">
          <h2 className="font-serif text-2xl text-nordic-navy mb-2">
            {lang === 'da'
              ? '3. SKAT-Opdelt Faktura: Arbejdsløn vs. Materialer'
              : '3. SKAT-Compliant Labor vs. Materials Invoice Split'}
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            {lang === 'da'
              ? `Klar adskillelse af arbejdsløn, materialer og kørsel under CVR 45009769 (${vatLabel}).`
              : `Explicitly separates labor (arbejdsløn) from materials (materialer) and transport (kørsel) under CVR 45009769 (${vatLabel}).`}
          </p>

          <div className="border border-slate-200 divide-y divide-slate-200 text-sm">
            <div className="flex justify-between p-3.5">
              <span>Arbejdsløn / Labor ({vatLabel})</span>
              <span className="font-semibold">{dossier.laborDkk.toLocaleString('da-DK')} DKK</span>
            </div>
            <div className="flex justify-between p-3.5">
              <span>Materialer &amp; beslag / Materials ({vatLabel})</span>
              <span className="font-semibold">
                {dossier.materialsDkk.toLocaleString('da-DK')} DKK
              </span>
            </div>
            <div className="flex justify-between p-3.5">
              <span>Kørsel / Transport ({vatLabel})</span>
              <span className="font-semibold">
                {dossier.transportDkk.toLocaleString('da-DK')} DKK
              </span>
            </div>
            <div className="flex justify-between p-4 bg-nordic-navy text-white font-semibold">
              <span>Total ({vatLabel})</span>
              <span>{dossier.totalDkk.toLocaleString('da-DK')} DKK</span>
            </div>
          </div>

          <div className="mt-5 grid sm:grid-cols-2 gap-4 text-xs">
            <div className="border border-slate-200 p-4 bg-slate-50">
              <strong className="text-nordic-navy block mb-1">
                {lang === 'da'
                  ? 'SKAT Servicefradrag Status (2026)'
                  : 'SKAT Servicefradrag Status (2026)'}
              </strong>
              <p className="text-slate-600 leading-relaxed">
                {dossier.servicefradragEligible
                  ? lang === 'da'
                    ? 'Indeholder fradragsberettiget arbejde (f.eks. have/terrasse, alarm eller hvidevarer). Indberet arbejdsløn-linjen via skat.dk TastSelv.'
                    : 'Contains eligible Servicefradrag work (e.g., garden/terrace/appliance/alarm). Declare the labor line above on skat.dk TastSelv.'
                  : lang === 'da'
                  ? 'Almindelig indendørs montering/maling giver ikke Servicefradrag, men arbejdsløn og materialer er udspecificeret til refusion / regnskab.'
                  : 'Standard indoor assembly/painting is not eligible for SKAT Servicefradrag, though labor/materials remain itemized for HR relocation reimbursement.'}
              </p>
            </div>
            <div className="border border-slate-200 p-4 bg-slate-50">
              <strong className="text-nordic-navy flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-4 h-4 text-nordic-gold" />
                {lang === 'da'
                  ? 'Autoriseret El / VVS Partner-Godkendelse'
                  : 'Autoriseret El / VVS Partner Sign-Off'}
              </strong>
              <p className="text-slate-600 leading-relaxed">{elVvsText}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
