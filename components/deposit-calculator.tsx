'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Language } from '@/lib/offers';

interface IssueItem {
  id:
    | 'tvHoles'
    | 'curtainHoles'
    | 'scuffedWalls'
    | 'wornSilicone'
    | 'looseHardware'
    | 'outdoorUpkeep';
  da: string;
  en: string;
  riskMin: number;
  riskMax: number;
}

const ISSUE_ITEMS: IssueItem[] = [
  {
    id: 'tvHoles',
    da: 'Huller i væg efter TV-beslag',
    en: 'TV wall mount holes (unfilled / plugs left in)',
    riskMin: 2200,
    riskMax: 4500,
  },
  {
    id: 'curtainHoles',
    da: 'Huller efter gardinstænger, hylder eller billeder',
    en: 'Curtain rod, shelving & picture drill holes',
    riskMin: 1800,
    riskMax: 4200,
  },
  {
    id: 'scuffedWalls',
    da: 'Mærker på vægge eller afskallet maling på karme/lister',
    en: 'Chipped woodwork/trim or scuffed wall surfaces',
    riskMin: 4500,
    riskMax: 9500,
  },
  {
    id: 'wornSilicone',
    da: 'Misfarvet/revnet silikone i bad & køkken eller kalk',
    en: 'Worn bathroom/kitchen silicone & limescale buildup',
    riskMin: 1800,
    riskMax: 3800,
  },
  {
    id: 'looseHardware',
    da: 'Løse dørgreb, skabslåger eller manglende lampeudtag-dæksler',
    en: 'Loose handles, cabinet hinges or missing lampeudtag covers',
    riskMin: 1200,
    riskMax: 2600,
  },
  {
    id: 'outdoorUpkeep',
    da: 'Altan, terrasse eller have trænger til klargøring (Servicefradrag)',
    en: 'Terrace, balcony or garden upkeep needed (Servicefradrag eligible)',
    riskMin: 1500,
    riskMax: 3500,
  },
];

export function DepositCalculator({ lang = 'en' }: { lang?: Language }) {
  const [sqm, setSqm] = useState(75);
  const [yearsLived, setYearsLived] = useState<'<1' | '1-2' | '3-5' | '5+'>('1-2');
  const [depositDkk, setDepositDkk] = useState(36000);
  const [selected, setSelected] = useState<Record<IssueItem['id'], boolean>>({
    tvHoles: true,
    curtainHoles: true,
    scuffedWalls: true,
    wornSilicone: true,
    looseHardware: false,
    outdoorUpkeep: false,
  });

  const toggleIssue = (id: IssueItem['id']) => {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const calculation = useMemo(() => {
    const checkedItems = ISSUE_ITEMS.filter((item) => selected[item.id]);
    const sizeMultiplier = sqm <= 60 ? 1 : sqm <= 95 ? 1.3 : 1.65;
    const tenureDiscount = yearsLived === '5+' ? 0.85 : 1; // Normal wear tolerance over long stays

    const baseAdminInspectionRisk = checkedItems.length > 0 ? 1500 : 0;
    const rawMin = checkedItems.reduce((acc, item) => acc + item.riskMin, baseAdminInspectionRisk);
    const rawMax = checkedItems.reduce((acc, item) => acc + item.riskMax, baseAdminInspectionRisk);

    const riskMin = Math.min(
      depositDkk,
      Math.round((rawMin * sizeMultiplier * tenureDiscount) / 100) * 100
    );
    const riskMax = Math.min(
      depositDkk,
      Math.round((rawMax * sizeMultiplier * tenureDiscount) / 100) * 100
    );

    const recommendedPackageDkk = sqm <= 60 ? 6500 : sqm <= 95 ? 10500 : 14500;
    const estimatedSavingsMin = Math.max(0, riskMin - recommendedPackageDkk);
    const estimatedSavingsMax = Math.max(0, riskMax - recommendedPackageDkk);

    const summaryList = checkedItems.map((i) => i[lang]).join(', ');
    const prefillNote =
      lang === 'da'
        ? `Flyttesyn-tjek (${sqm} m², ${yearsLived} år, depositum ${depositDkk.toLocaleString(
            'da-DK'
          )} DKK): ${summaryList || 'generel gennemgang'}`
        : `Flyttesyn prep (${sqm} m², ${yearsLived} yrs, deposit ${depositDkk.toLocaleString(
            'en-US'
          )} DKK): ${summaryList || 'general pre-inspection check'}`;

    const quoteUrl = `${lang === 'da' ? '/da' : '/en'}?offer=move_out&note=${encodeURIComponent(
      prefillNote
    )}#quote-intake`;

    return {
      checkedCount: checkedItems.length,
      riskMin,
      riskMax,
      recommendedPackageDkk,
      estimatedSavingsMin,
      estimatedSavingsMax,
      quoteUrl,
      outdoorSelected: selected.outdoorUpkeep,
    };
  }, [sqm, yearsLived, depositDkk, selected, lang]);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Inputs */}
      <div className="lg:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="calc-sqm"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1.5"
            >
              {lang === 'da' ? 'Boligstørrelse (m²)' : 'Apartment Size (m²)'}
            </label>
            <Input
              id="calc-sqm"
              type="number"
              min={20}
              max={250}
              value={sqm}
              onChange={(e) => setSqm(Math.max(20, Math.min(250, Number(e.target.value) || 20)))}
              className="h-11 rounded-none border-slate-200 bg-slate-50 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="calc-years"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1.5"
            >
              {lang === 'da' ? 'Botid i lejemålet' : 'Years Lived There'}
            </label>
            <select
              id="calc-years"
              value={yearsLived}
              onChange={(e) => setYearsLived(e.target.value as '<1' | '1-2' | '3-5' | '5+')}
              className="w-full h-11 px-3 border border-slate-200 bg-slate-50 text-sm"
            >
              <option value="<1">{lang === 'da' ? 'Under 1 år' : '< 1 year'}</option>
              <option value="1-2">{lang === 'da' ? '1–2 år' : '1–2 years'}</option>
              <option value="3-5">{lang === 'da' ? '3–5 år' : '3–5 years'}</option>
              <option value="5+">{lang === 'da' ? '5+ år' : '5+ years'}</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="calc-deposit"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1.5"
            >
              {lang === 'da' ? 'Indbetalt depositum (DKK)' : 'Deposit Paid (DKK)'}
            </label>
            <Input
              id="calc-deposit"
              type="number"
              min={5000}
              max={150000}
              step={1000}
              value={depositDkk}
              onChange={(e) =>
                setDepositDkk(Math.max(5000, Math.min(150000, Number(e.target.value) || 5000)))
              }
              className="h-11 rounded-none border-slate-200 bg-slate-50 text-sm"
            />
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy mb-3">
            {lang === 'da'
              ? 'Markér punkter der skal udbedres før flyttesyn:'
              : 'Tick any wear or holes present before flyttesyn:'}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {ISSUE_ITEMS.map((item) => {
              const isChecked = selected[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleIssue(item.id)}
                  className={`text-left p-3.5 border transition-colors flex items-start gap-3 ${
                    isChecked
                      ? 'border-nordic-navy bg-nordic-navy/5 text-nordic-navy'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-nordic-gold'
                  }`}
                >
                  <div
                    className={`w-4 h-4 mt-0.5 shrink-0 border flex items-center justify-center ${
                      isChecked
                        ? 'bg-nordic-navy border-nordic-navy text-white'
                        : 'border-slate-300'
                    }`}
                  >
                    {isChecked && <CheckCircle2 className="w-3 h-3" />}
                  </div>
                  <span className="text-xs font-medium leading-relaxed">{item[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Risk Output */}
      <div className="lg:col-span-5 bg-nordic-navy text-white p-7 sm:p-8 shadow-2xl border border-nordic-gold/30 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold mb-2">
            <AlertTriangle className="w-4 h-4" />
            {lang === 'da' ? 'Estimeret Fradragsrisiko' : 'Estimated Deduction Risk'}
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-white">
            {calculation.riskMin.toLocaleString(lang === 'da' ? 'da-DK' : 'en-US')} –{' '}
            {calculation.riskMax.toLocaleString(lang === 'da' ? 'da-DK' : 'en-US')} DKK
          </div>
          <p className="text-xs text-white/70 mt-2 leading-relaxed">
            {lang === 'da'
              ? 'Vejledende risiko baseret på typiske danske udlejer-/malersatser ved flyttesyn (ekskl. gulvafslibning).'
              : 'Indicative risk based on typical Copenhagen landlord contractor rates at flyttesyn (excluding floor sanding).'}
          </p>
        </div>

        <div className="bg-white/10 border border-white/15 p-5 space-y-2">
          <div className="text-[10px] uppercase tracking-[0.25em] text-nordic-gold font-bold">
            {lang === 'da'
              ? 'Fix før flyttesyn — Fastprispakke'
              : 'Fix Before Inspection — Fixed Price'}
          </div>
          <div className="font-serif text-2xl">
            {sqm <= 60
              ? lang === 'da'
                ? 'Fra 6.500 DKK inkl. moms'
                : 'From 6,500 DKK incl. VAT (inkl. moms)'
              : lang === 'da'
              ? `Est. ${calculation.recommendedPackageDkk.toLocaleString('da-DK')} DKK inkl. moms`
              : `Est. ${calculation.recommendedPackageDkk.toLocaleString(
                  'en-US'
                )} DKK incl. VAT (inkl. moms)`}
          </div>
          <p className="text-xs text-white/75 leading-relaxed">
            {sqm <= 60
              ? lang === 'da'
                ? 'Startpakke (6.500 DKK inkl. moms) dækker op til 60 m² / 8 timer samt før/efter-fotorapport.'
                : 'Base tier (6,500 DKK incl. VAT) covers up to 60 m² / 8 hrs plus before/after handover photo dossier.'
              : lang === 'da'
              ? `For ${sqm} m² udarbejder vi et fast tilbud (6.500–18.000 DKK inkl. moms) inden for 15 min. fra dine fotos.`
              : `For ${sqm} m², we issue an exact fixed quote (6,500–18,000 DKK incl. VAT) within 15 min from your photos.`}
          </p>
          {calculation.estimatedSavingsMax > 0 && (
            <div className="pt-2 text-xs font-semibold text-nordic-gold">
              {lang === 'da'
                ? `Mulig besparelse på depositum: op til ${calculation.estimatedSavingsMax.toLocaleString(
                    'da-DK'
                  )} DKK`
                : `Potential deposit protection: up to ${calculation.estimatedSavingsMax.toLocaleString(
                    'en-US'
                  )} DKK`}
            </div>
          )}
        </div>

        {calculation.outdoorSelected && (
          <div className="bg-nordic-gold/15 border border-nordic-gold/40 p-3.5 text-xs text-white/90">
            {lang === 'da'
              ? 'Tip: Have-/terrassearbejde er omfattet af Servicefradrag (op til 18.300 DKK i 2026) på arbejdsløn inkl. moms. Vi opdeler arbejdsløn og materialer automatisk på fakturaen.'
              : 'Tip: Garden/terrace upkeep qualifies for Danish 2026 Servicefradrag (up to 18,300 DKK/adult on labor). We itemize labor vs. materials on your CVR invoice.'}
          </div>
        )}

        <Link href={calculation.quoteUrl} className="block">
          <Button className="w-full h-12 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.22em]">
            {lang === 'da'
              ? 'Send tjekliste til Photo-to-Quote'
              : 'Send This Checklist to Photo-to-Quote'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>

        <p className="text-[11px] text-white/60 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-nordic-gold shrink-0" />
          {lang === 'da'
            ? 'Gratis værktøj — ingen bindende bestilling før du godkender dit faste tilbud.'
            : 'Free estimator — no obligation until you approve your fixed-price quote.'}
        </p>
      </div>
    </div>
  );
}
