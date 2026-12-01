'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/language-provider';

export default function PrivacyPage() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white pt-32 pb-24 px-4">
      <div className="max-w-3xl mx-auto text-nordic-navy">
        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-4">
          {lang === 'da' ? 'Privatliv & GDPR' : 'Privacy & GDPR'}
        </p>
        <h1 className="font-serif text-4xl md:text-5xl mb-6">
          {lang === 'da' ? 'Privatlivs- og Cookiepolitik' : 'Privacy & Cookie Policy'}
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
              {lang === 'da' ? '1. Dataansvarlig' : '1. Data Controller'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Nordic Handyman (CVR: 45009769), Strandvejen 100, 2900 Hellerup, Danmark, er dataansvarlig for personoplysninger indsamlet via nordichandyman.dk, vores Photo-to-Quote formular, partnerhenvendelser og direkte kontakt.'
                : 'Nordic Handyman (CVR: 45009769), Strandvejen 100, 2900 Hellerup, Denmark, acts as the data controller for personal data collected through nordichandyman.dk, our Photo-to-Quote intake, partner inquiries, and direct communications.'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da'
                ? '2. Formål, retsgrundlag & billeder fra Photo-to-Quote'
                : '2. Purpose, Legal Basis & Photo-to-Quote Uploads'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Vi behandler navn, e-mail, telefonnummer, postnummer, opgavebeskrivelse og uploadede fotos for at kunne udarbejde et fastpristilbud, vurdere behov for autoriseret el/VVS-partner og udføre den bestilte ydelse (GDPR art. 6, stk. 1, litra b og f). Uploadede billeder gemmes i privat, adgangsbegrænset storage og deles ikke med uvedkommende.'
                : 'We process your name, email, phone number, postal code, task notes, and uploaded photos solely to scope a fixed-price quote, verify licensed Danish el/VVS requirements, and deliver requested property services (GDPR Art. 6(1)(b) and (f)). Uploaded images are stored in private, access-restricted storage and are never published.'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da' ? '3. Opbevaring & sletning' : '3. Retention & Storage'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Tilbudshenvendelser uden efterfølgende ordre slettes senest 12 måneder efter seneste dialog. Faktura- og regnskabsbilag for udførte opgaver opbevares i 5 år i henhold til den danske bogføringslov.'
                : 'Unconverted quote requests and intake photos are deleted within 12 months of last correspondence. Invoices and bookkeeping records for completed engagements are retained for 5 years under the Danish Bookkeeping Act (Bogføringsloven).'}
            </p>
          </section>

          <section id="cookies">
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da' ? '4. Cookies & analyse' : '4. Cookies & Analytics'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Vi anvender kun teknisk nødvendige session-/sprogindstillinger samt aggregeret, anonymiseret trafikmåling (Vercel Web Analytics) uden reklamecookies fra tredjepart.'
                : 'We use only strictly necessary functional state (such as Danish/English language preference) and privacy-friendly aggregated analytics (Vercel Web Analytics) without third-party advertising trackers.'}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-nordic-navy mb-2">
              {lang === 'da' ? '5. Dine rettigheder' : '5. Your Rights'}
            </h2>
            <p>
              {lang === 'da'
                ? 'Du har ret til indsigt, berigtigelse, sletning samt begrænsning af behandling. Skriv til kontakt@nordichandyman.dk eller ring på +45 71 87 33 67 for henvendelser om dine data.'
                : 'You have the right to request access, correction, restriction, or deletion of your personal data under GDPR. Contact kontakt@nordichandyman.dk or +45 71 87 33 67 for any privacy request.'}
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex gap-6 text-xs uppercase tracking-widest font-bold">
          <Link href="/terms" className="text-nordic-navy hover:text-nordic-gold">
            {lang === 'da' ? 'Handelsbetingelser' : 'Terms of Service'}
          </Link>
          <Link href="/kontakt" className="text-nordic-navy hover:text-nordic-gold">
            {lang === 'da' ? 'Kontakt' : 'Contact'}
          </Link>
        </div>
      </div>
    </div>
  );
}
