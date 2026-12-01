'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';

export function OmOsView() {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      <main>
        <section className="relative h-[55vh] flex items-center justify-center overflow-hidden bg-nordic-navy">
          <div className="absolute inset-0 bg-slate-950/45 z-10" />
          <Image
            src="/images/nordic-handyman.jpg"
            alt="Om Nordic Handyman — København"
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20 text-center text-white px-6 max-w-5xl">
            <h1 className="text-5xl md:text-7xl font-serif mb-8 tracking-tight leading-[1]">
              {lang === 'da' ? 'Om Nordic Handyman' : 'About Nordic Handyman'}
            </h1>
            <div className="w-24 h-1 bg-nordic-gold mx-auto" />
          </div>
        </section>

        <section className="py-28 px-6 bg-white relative">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-[11px] uppercase tracking-[0.5em] text-nordic-gold font-bold mb-8 flex items-center gap-4">
              <span className="w-12 h-px bg-nordic-gold" />
              {lang === 'da' ? 'Dansk & Engelsk Håndværksservice' : 'English & Danish Handyman Care'}
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif text-nordic-navy mb-10 leading-[1.15] tracking-tight">
              {lang === 'da'
                ? 'Faste priser og pålidelig ejendomsservice uden sprogbarrierer.'
                : 'Fixed-price handyman setups and property maintenance without language friction.'}
            </h3>
            <div className="space-y-6 text-lg text-slate-600 font-light leading-relaxed">
              <p>
                {lang === 'da'
                  ? 'Nordic Handyman hjælper internationale medarbejdere, relocation-bureauer, kontorer, privatklinikker og private udlejere i Storkøbenhavn (København, Frederiksberg, Nordhavn, Lyngby og Hellerup) med indflytningspakker, istandsættelse før flyttesyn og månedlige vedligeholdelsesaftaler.'
                  : 'Nordic Handyman serves relocating international professionals, relocation agencies, boutique offices, clinics, and private landlords across Greater Copenhagen (Copenhagen, Frederiksberg, Nordhavn, Lyngby, and Hellerup) with fixed-price move-in setups, flyttesyn prep, and monthly maintenance retainers.'}
              </p>
              <p>
                {lang === 'da'
                  ? 'Gennem vores Photo-to-Quote flow vurderer vi opgaver ud fra dine billeder og noter på 15 minutter — altid kvalitetssikret med tjek for lovpligtig autoriseret el/VVS, erhvervsansvarsforsikring og et fast hold af håndplukkede fagfolk (CVR: 45009769).'
                  : 'Through our Photo-to-Quote intake, we scope tasks from your photos and brief within 15 minutes — reviewed by our operations lead with automatic Danish autoriseret el/VVS compliance checks, commercial liability insurance, and a vetted trades bench (CVR: 45009769).'}
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/#quote-intake">
                <Button className="h-12 px-8 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em]">
                  {lang === 'da' ? 'Start Photo-to-Quote' : 'Start Photo-to-Quote'}
                </Button>
              </Link>
              <Link href="/kontakt">
                <Button
                  variant="outline"
                  className="h-12 px-8 border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none text-[10px] font-bold uppercase tracking-[0.25em]"
                >
                  {lang === 'da' ? 'Kontakt os' : 'Contact us'}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
