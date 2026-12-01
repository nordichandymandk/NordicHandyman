'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';

export default function TermsPage() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-3xl mx-auto text-nordic-navy">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-4">
          {lang === 'da' ? 'Betingelser & Afgrænsning' : 'Terms & Scope'}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mb-6">
          {lang === 'da' ? 'Handels- og Servicebetingelser' : 'Terms of Service'}
        </h1>
        <p className="text-sm text-slate-500 mb-10">
          Nordic Handyman · CVR: 45009769 · Strandvejen 100, 2900 Hellerup ·{' '}
          <a href="mailto:kontakt@nordichandyman.dk" className="underline">
            kontakt@nordichandyman.dk
          </a>
        </p>

        <div className="space-y-8 text-sm md:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da'
                ? '1. Priser & dansk moms (Markedsføringsloven)'
                : '1. Pricing & Danish VAT Rules'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Alle priser rettet mod private forbrugere (f.eks. Indflytningsklar Pakke fra 3.900 DKK inkl. moms og Flyttesyn Refresh fra 6.500 DKK inkl. moms) er angivet inklusive 25% dansk moms. Erhvervsaftaler og B2B-retainers (fra 2.900 DKK/md. ekskl. moms) er angivet eksklusive moms.'
                : 'All consumer-facing package prices (e.g., Move-In Ready Package from 3,900 DKK incl. VAT and Move-Out Refresh from 6,500 DKK incl. VAT) include 25% Danish VAT (inkl. moms). Business and landlord retainers (from 2,900 DKK/mo excl. VAT) are stated exclusive of VAT (ekskl. moms).'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da'
                ? '2. Pakkeafgrænsning & Photo-to-Quote godkendelse'
                : '2. Package Scope Caps & Quote Confirmation'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Indflytningsklar startpakke (3.900 DKK inkl. moms) dækker op til 4 arbejdstimer eller op til 6 standardophæng/samlinger inkl. standard rawlplugs og skruer. Flyttesyn startpakke (6.500 DKK inkl. moms) dækker 1–2 værelser op til 60 m² (maks. 8 timer). Større omfang prissættes skriftligt før opstart efter gennemgang af dine fotos.'
                : 'The Move-In Ready base tier (3,900 DKK incl. VAT) covers up to 4 labor hours or up to 6 standard mountings/assemblies including standard anchors and screws. The Move-Out base tier (6,500 DKK incl. VAT) covers 1–2 rooms up to 60 m² (up to 8 hours). Larger scopes are quoted explicitly in writing from your photos prior to booking.'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da'
                ? '3. Autoriseret el & VVS'
                : '3. Licensed Danish Electrical & VVS Work'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Arbejde, der efter dansk lovgivning kræver autorisation (f.eks. faste el-installationer, eltavle, vådrums-el, skjulte vandrør, fjernvarme, gas og afløb), udføres udelukkende gennem vores tilknyttede autoriserede el- og VVS-partnere og fremgår særskilt af tilbuddet.'
                : 'Work requiring statutory Danish authorization (fixed electrical wiring, breaker panels, wet-zone electrical, pressurized plumbing, district heating, gas, or drainage) is executed exclusively by our partnered autoriseret el/VVS subcontractors and itemized clearly in your quote.'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da'
                ? '4. SLA, aflysning & ansvarsforsikring'
                : '4. Scheduling SLA, Cancellation & Insurance'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Godkendte indflytnings- og flyttesynsopgaver samt aktive erhvervsaftaler sigter mod udførelse inden for 48–72 timer i Storkøbenhavn. Flytning eller aflysning bedes meddelt senest 24 timer før aftalt tid. Alt udført arbejde er dækket af erhvervsansvarsforsikring under CVR: 45009769.'
                : 'Confirmed Move-In, Move-Out, and active retainer tickets target a 48–72 hour execution window across Greater Copenhagen. Rescheduling or cancellation requires at least 24 hours notice. All work is covered by commercial liability insurance (erhvervsansvarsforsikring) under CVR: 45009769.'}
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex gap-6 text-xs uppercase tracking-widest font-bold">
          <Link href="/privacy" className="text-nordic-navy hover:text-nordic-gold">
            {lang === 'da' ? 'Privatlivspolitik' : 'Privacy Policy'}
          </Link>
          <Link href="/partners" className="text-nordic-navy hover:text-nordic-gold">
            {lang === 'da' ? 'Relocation Partnere' : 'Relocation Partners'}
          </Link>
        </div>
      </div>
    </div>
  );
}
