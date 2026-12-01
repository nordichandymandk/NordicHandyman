import type { Metadata } from 'next';
import Link from 'next/link';
import { DepositCalculator } from '@/components/deposit-calculator';
import { JsonLd } from '@/components/json-ld';
import { buildFaqSchema, SITE_URL } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Copenhagen Rental Deposit & Flyttesyn Risk Calculator | Nordic Handyman',
  description:
    'Free 60-second Copenhagen deposit-back risk calculator. Estimate landlord flyttesyn deductions for wall holes, paint & silicone vs. fixing before handover from 6,500 DKK incl. VAT.',
  alternates: {
    canonical: '/en/deposit-check',
    languages: {
      'en-DK': '/en/deposit-check',
      'da-DK': '/da/depositum-tjek',
    },
  },
};

const FAQS = [
  {
    question: 'How accurate is the Copenhagen Deposit-Back Risk Calculator?',
    answer:
      'It gives an indicative range based on common Danish landlord contractor billing for wall patching, repainting, bathroom silicone, and hardware adjustments across Copenhagen apartments. Upload 1–4 photos for an exact fixed-price quote within 15 minutes.',
  },
  {
    question: 'Do I still pay 6,500 DKK incl. VAT if my apartment is larger than 60 m²?',
    answer:
      'The 6,500 DKK incl. VAT (inkl. moms) Move-Out Refresh base tier covers 1–2 room flats up to 60 m² (up to 8 labor hours). Larger 80–160 m² apartments are transparently quoted up to 18,000 DKK incl. VAT from your photos before you commit.',
  },
];

export default function EnglishDepositCheckPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Copenhagen Deposit-Back (Flyttesyn) Risk Calculator',
    url: `${SITE_URL}/en/deposit-check`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'DKK' },
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-24 px-4">
      <JsonLd data={[appSchema, buildFaqSchema(FAQS)]} />

      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10">
          <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.35em] text-nordic-gold mb-4">
            <span>Free 60-Second Estimator · Flyttesyn Protection</span>
            <span className="text-slate-300">·</span>
            <Link href="/da/depositum-tjek" className="underline text-nordic-navy">
              Dansk version
            </Link>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-nordic-navy mb-4 leading-tight">
            Copenhagen Deposit-Back (Flyttesyn) Risk Calculator.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed">
            Leaving a Copenhagen rental? Check your estimated landlord deduction exposure in 60 seconds and compare fixing holes, scuffs, and silicone before key handover (from 6,500 DKK incl. VAT / inkl. moms).
          </p>
        </div>

        <DepositCalculator lang="en" />

        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {FAQS.map((faq) => (
            <div key={faq.question} className="bg-white border border-slate-200 p-6">
              <h2 className="font-serif text-xl text-nordic-navy mb-2">{faq.question}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
