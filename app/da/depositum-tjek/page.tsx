import type { Metadata } from 'next';
import Link from 'next/link';
import { DepositCalculator } from '@/components/deposit-calculator';
import { JsonLd } from '@/components/json-ld';
import { buildFaqSchema, SITE_URL } from '@/lib/seo-schema';

export const metadata: Metadata = {
  title: 'Flyttesyn & Depositum-Tjek Beregner København | Nordic Handyman',
  description:
    'Gratis 60-sekunders beregner: Estimér risikoen for fradrag i dit depositum ved flyttesyn i København og sammenlign med fastprisklargøring fra 6.500 DKK inkl. moms.',
  alternates: {
    canonical: '/da/depositum-tjek',
    languages: {
      'da-DK': '/da/depositum-tjek',
      'en-DK': '/en/deposit-check',
    },
  },
};

const FAQS = [
  {
    question: 'Hvornår bør man udbedre huller og maling før flyttesyn?',
    answer:
      'Ideelt 2–4 dage før nøgleoverdragelse, så spartelmasse, pletmaling og ny silikone i badet når at tørre helt inden udlejers gennemgang.',
  },
  {
    question: 'Hvad koster det at få udbedret før flyttesyn?',
    answer:
      'Startpakken til lejligheder op til 60 m² (maks. 8 timer) koster 6.500 DKK inkl. moms. Større boliger op til 160 m² prissættes fast mellem 6.500 og 18.000 DKK inkl. moms ud fra dine fotos.',
  },
];

export default function DanishDepositCheckPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Flyttesyn & Depositum-Tjek Beregner',
    url: `${SITE_URL}/da/depositum-tjek`,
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
            <span>Gratis 60-Sekunders Beregner · Flyttesyn</span>
            <span className="text-slate-300">·</span>
            <Link href="/en/deposit-check" className="underline text-nordic-navy">
              English version
            </Link>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl text-nordic-navy mb-4 leading-tight">
            Beregner: Hvad risikerer du at miste ved flyttesyn i København?
          </h1>
          <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed">
            Få et hurtigt estimat på typiske fraflytningsfradrag for rawlplug-huller, vægmærker og silikone — og send din tjekliste direkte til vores Photo-to-Quote fastprispakke (fra 6.500 DKK inkl. moms).
          </p>
        </div>

        <DepositCalculator lang="da" />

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
