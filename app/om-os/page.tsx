'use client';

import Image from 'next/image';
import { useLanguage } from '@/components/language-provider';

export default function OmOs() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <main>
        {/* Cinematic Hero Section */}
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/40 z-10" />
          <Image
            src="/images/Nordic Handyman.jpg"
            alt="Om Nordic Handyman"
            fill
            className="object-cover scale-110"
            priority
          />
          <div className="relative z-20 text-center text-white px-6 max-w-6xl">
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif mb-12 tracking-tight leading-[1]">
              {lang === 'da' ? 'Vores Vision' : 'Our Vision'}
            </h1>
            <div className="w-24 h-1 bg-nordic-gold mx-auto" />
          </div>
        </section>

        {/* Editorial Introduction */}
        <section className="py-40 lg:py-60 px-6 bg-white relative">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[11px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-12 flex items-center gap-4">
              <span className="w-12 h-px bg-nordic-gold" />
              {lang === 'da' ? 'Om Nordic Handyman' : 'About Nordic Handyman'}
            </h2>
            <h3 className="text-4xl md:text-6xl font-serif text-nordic-navy mb-16 leading-[1.1] tracking-tight">
              {lang === 'da'
                ? 'Vi forener teknisk overlegenhed med absolut diskretion.'
                : 'Uniting technical superiority with absolute discretion.'}
            </h3>
            <div className="prose prose-xl prose-slate max-w-none">
              <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed mb-12 font-serif italic">
                {lang === 'da'
                  ? 'Nordic Handyman blev grundlagt med en mission om at transformere ejendomsservice til en eksklusiv concierge-oplevelse.'
                  : 'Nordic Handyman was founded with a mission to transform property service into an exclusive concierge experience.'}
              </p>
              <div className="space-y-8 text-lg text-slate-400 font-light leading-relaxed font-sans tracking-wide">
                <p>
                  {lang === 'da'
                    ? 'Vi ved, at din tid er din mest værdifulde ressource. Derfor har vi skabt en tjeneste, der varetager alle aspekter af din ejendom med samme omhu, som hvis den var vores egen. Fra de fineste detaljer i herskabslejligheden på Østerbro til den omfattende parkpleje på Strandvejen.'
                    : 'We know that your time is your most valuable resource. That is why we have created a service that handles all aspects of your property with the same care as if it were our own. From the finest details in the manor apartment in Østerbro to the extensive park care on Strandvejen.'}
                </p>
                <p>
                  {lang === 'da'
                    ? 'Vores team består af nøje udvalgte specialister, der alle er sikkerhedsgodkendte og opererer under strenge fortrolighedsaftaler. Vi tror ikke på standardløsninger, men på skræddersyet kvalitet, der matcher de højeste standarder.'
                    : 'Our team consists of carefully selected specialists, all of whom are security-cleared and operate under strict confidentiality agreements. We do not believe in standard solutions, but in bespoke quality that matches the highest standards.'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
