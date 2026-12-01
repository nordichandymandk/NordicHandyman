'use client';

import { CheckCircle2, FileCheck2, Printer, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
  const vatLabel =
    dossier.billingMode === 'b2b_ekskl_moms'
      ? 'ekskl. moms (excl. VAT)'
      : 'inkl. moms (incl. 25% VAT)';

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-24 px-4 print:bg-white print:pt-6">
      <div className="max-w-4xl mx-auto bg-white border border-slate-200 shadow-xl p-8 sm:p-12 print:shadow-none print:border-0">
        {dossier.isSample && (
          <div className="mb-6 bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 font-medium">
            SAMPLE HANDOVER-READY COMPLETION DOSSIER — Illustrative deliverable showing the exact photo-verified report and SKAT-split invoice shared with relocation agencies, HR teams, and landlords after job sign-off.
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-nordic-gold mb-2 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4" />
              Handover-Ready Completion Dossier
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-nordic-navy mb-2">
              {dossier.referenceCode}
            </h1>
            <p className="text-sm text-slate-600">
              {dossier.propertySummary} · Postal Code {dossier.postalCode} · Completed{' '}
              {dossier.completedAt}
            </p>
            {dossier.partnerCode && (
              <p className="text-xs font-semibold text-nordic-navy mt-1">
                Partner Priority Code: {dossier.partnerCode}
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
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* Before & After Photos */}
        <section className="py-8 border-b border-slate-200">
          <h2 className="font-serif text-2xl text-nordic-navy mb-5">
            1. Timestamped Before &amp; After Documentation
          </h2>
          <div className="space-y-6">
            {dossier.photos.map((item) => (
              <div key={item.label} className="border border-slate-200 p-4 bg-slate-50/40">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <strong className="text-sm text-nordic-navy">{item.label}</strong>
                  <span className="text-[11px] font-mono text-slate-500">{item.timestamp}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1.5">
                      Before
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.beforeUrl}
                      alt={`${item.label} before`}
                      className="w-full h-48 object-cover border border-slate-200"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 block mb-1.5">
                      After (Handover Ready)
                    </span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.afterUrl}
                      alt={`${item.label} after`}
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
            2. Signed Task Completion Checklist
          </h2>
          <div className="space-y-2.5">
            {dossier.checklist.map((row) => (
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
            3. SKAT-Compliant Labor vs. Materials Invoice Split
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            Explicitly separates labor (arbejdsløn) from materials (materialer) and transport (kørsel) under CVR 45009769 ({vatLabel}).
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
                SKAT Servicefradrag Status (2026)
              </strong>
              <p className="text-slate-600 leading-relaxed">
                {dossier.servicefradragEligible
                  ? 'Contains eligible Servicefradrag work (e.g., garden/terrace/appliance/alarm). Declare the labor line above on skat.dk TastSelv.'
                  : 'Standard indoor assembly/painting is not eligible for SKAT Servicefradrag, though labor/materials remain itemized for HR relocation reimbursement.'}
              </p>
            </div>
            <div className="border border-slate-200 p-4 bg-slate-50">
              <strong className="text-nordic-navy flex items-center gap-1.5 mb-1">
                <ShieldCheck className="w-4 h-4 text-nordic-gold" />
                Autoriseret El / VVS Partner Sign-Off
              </strong>
              <p className="text-slate-600 leading-relaxed">
                {dossier.elVvsSignoff ||
                  'No licensed electrical rewiring or concealed VVS plumbing work required on this engagement.'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
