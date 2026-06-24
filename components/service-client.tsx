'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { getServiceKey } from '@/lib/service-utils';
import {
  ChevronLeft, Shield, Sparkles, UserCheck, Globe, ArrowRight
} from 'lucide-react';

interface SubService {
  title: string;
  description: string;
  image: string;
}

interface ServiceItem {
  name: string;
  text: string;
  subServices?: SubService[];
}

export default function ServiceClient({ slug }: { slug: string }) {
  const { lang, setLang, t } = useLanguage();

  const serviceKey = getServiceKey(slug);

  const service = (serviceKey ? t.services.items[serviceKey as keyof typeof t.services.items] : {
    name: 'Service',
    text: 'Professionel håndværkerservice til dit hjem.',
    subServices: undefined
  }) as ServiceItem;

  const images: Record<string, string> = {
    'ejendomspleje': '/images/ejendomspleje-new.jpg',
    'havepleje': '/images/havepleje-new.jpg',
    'flytning': '/images/movers.jpg',
    'ambassadeservice': '/images/ambassadeservice-new.jpg'
  };

  const currentImage = images[slug] || '/images/nordic-handyman.jpg';

  return (
    <div className="min-h-screen bg-white">
      {/* Redesigned Luxury Header */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-12">
              <Link href="/" className="flex items-center">
                <Image
                  src="/images/Nordic Handyman Logo.png"
                  alt="Nordic Handyman"
                  width={220}
                  height={50}
                  className="h-10 w-auto"
                />
              </Link>
              <div className="hidden lg:flex items-center gap-10">
                <Link href="/#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.propertyCare}
                </Link>
                <Link href="/#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.gardenPark}
                </Link>
                <Link href="/#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.detailing}
                </Link>
                <Link href="/#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.diplomatic}
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <button
                onClick={() => setLang(lang === 'da' ? 'en' : 'da')}
                className="flex items-center gap-2 text-xs font-bold text-nordic-navy/60 hover:text-nordic-navy transition-colors uppercase tracking-widest"
                aria-label={lang === 'da' ? 'Switch to English' : 'Skift til dansk'}
              >
                <Globe className="w-4 h-4" />
                {lang === 'da' ? 'EN' : 'DA'}
              </button>
              <Link href={`/kontakt?service=${slug}`}>
                <Button variant="outline" className="hidden sm:flex border-nordic-navy/20 text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none px-8 h-12 uppercase tracking-widest text-xs transition-all">
                  {t.nav.requestConsultation}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-24">
        {/* Service Hero */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-slate-900/30 z-10" />
          <Image
            src={currentImage}
            alt={service.name}
            fill
            className="object-cover scale-105 animate-slow-zoom"
            priority
          />
          <div className="relative z-20 text-center text-white px-4">
            <Link href="/#services" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 text-white/60 hover:text-nordic-gold transition-colors">
              <ChevronLeft className="w-3 h-3" />
              {lang === 'da' ? 'Tilbage til services' : 'Back to services'}
            </Link>
            <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter font-playfair">{service.name}</h1>
            <div className="w-16 h-px bg-nordic-gold mx-auto" />
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-32 px-4 bg-[#fcfcfc]">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-xs uppercase tracking-[0.4em] text-nordic-gold font-bold mb-8">
                {lang === 'da' ? 'Ekspertise & Kvalitet' : 'Expertise & Quality'}
              </h2>
              <h3 className="text-5xl md:text-6xl font-bold text-nordic-navy mb-12 leading-[1.1] font-playfair">
                {lang === 'da' ? 'Skræddersyede løsninger til Danmarks fineste adresser.' : 'Bespoke solutions for Denmark\'s finest addresses.'}
              </h3>
              <p className="text-2xl text-slate-600 font-light leading-relaxed mb-12">
                {service.text} {lang === 'da'
                  ? 'Vi forener teknisk præcision med en dyb forståelse for diskretion. Vores team er dedikeret til at bevare og forædle jeres værdier.'
                  : 'We combine technical precision with a deep understanding of discretion. Our team is dedicated to preserving and refining your assets.'}
              </p>

              <div className="grid sm:grid-cols-3 gap-12">
                {[
                  { icon: Shield, title: t.values.discretion.title, desc: lang === 'da' ? 'Sikkerhedsgodkendt personale.' : 'Security-vetted staff.' },
                  { icon: Sparkles, title: t.values.quality.title, desc: lang === 'da' ? 'Kompromisløs finish.' : 'Uncompromising finish.' },
                  { icon: UserCheck, title: t.values.contact.title, desc: lang === 'da' ? 'Personlig opfølgning.' : 'Personal follow-up.' }
                ].map((item, i) => (
                  <div key={i} className="space-y-4">
                    <div className="w-12 h-12 border border-nordic-navy/10 flex items-center justify-center text-nordic-gold">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-nordic-navy uppercase tracking-widest text-xs">{item.title}</h4>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-nordic-navy p-12 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-nordic-gold/10 -mr-16 -mt-16 rounded-full blur-3xl" />
                <h4 className="text-3xl font-bold mb-8 font-playfair italic">
                  {lang === 'da' ? 'Privat Konsultation' : 'Private Consultation'}
                </h4>
                <p className="text-white/60 mb-12 font-light leading-relaxed text-lg">
                  {lang === 'da'
                    ? 'Vi værdsætter jeres privatliv. Kontakt os for en uforpligtende samtale om hvordan vi kan aflaste jeres hverdag.'
                    : 'We value your privacy. Contact us for a non-binding conversation about how we can ease your daily life.'}
                </p>
                <div className="space-y-4">
                  <Link href={`/kontakt?service=${slug}`} className="block">
                    <Button className="w-full h-16 bg-nordic-gold text-white hover:bg-white hover:text-nordic-navy rounded-none uppercase tracking-widest text-xs font-bold transition-all duration-500">
                      {t.nav.requestConsultation}
                    </Button>
                  </Link>
                  <a href="tel:+4571873367" className="flex items-center justify-center gap-3 w-full h-16 border border-white/10 hover:border-nordic-gold transition-all duration-500 uppercase tracking-widest text-xs font-bold">
                    <ArrowRight className="w-4 h-4 text-nordic-gold" />
                    {t.ctaSection.call}
                  </a>
                </div>

                <div className="mt-16 pt-12 border-t border-white/5 flex justify-between items-center">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-nordic-navy bg-slate-800" />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">
                    Trusted by 50+ Embassies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* REDESIGNED Sub-services Grid: Luxury Editorial Style */}
        {service.subServices && (
          <section className="py-32 px-4 bg-white border-y border-slate-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
                <div className="max-w-2xl">
                  <h2 className="text-xs uppercase tracking-[0.4em] text-nordic-gold font-bold mb-6">
                    {lang === 'da' ? 'Vores Specialer' : 'Our Specialties'}
                  </h2>
                  <h3 className="text-5xl md:text-7xl font-bold text-nordic-navy font-playfair tracking-tight">
                    {lang === 'da' ? 'Omfattende Løsninger' : 'Comprehensive Solutions'}
                  </h3>
                </div>
                <div className="hidden md:block w-32 h-px bg-slate-200 mb-6" />
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                {service.subServices.map((sub, i) => (
                  <div key={i} className="group relative flex flex-col h-[600px] overflow-hidden bg-slate-50">
                    {/* Background Image with subtle zoom and slight vignette */}
                    <div className="absolute inset-0 z-0">
                      <Image
                        src={sub.image}
                        alt={sub.title}
                        fill
                        className="object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                      />
                      {/* Subtle Overlay - less heavy than before */}
                      <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/10 to-black/60 transition-colors duration-700 group-hover:from-black/20 group-hover:to-black/80" />
                    </div>

                    {/* Editorial Content */}
                    <div className="relative z-10 flex flex-col h-full p-10 justify-between">
                      {/* Index Number - Sophisticated backdrop element */}
                      <div className="text-6xl font-playfair italic text-white/10 select-none transform -translate-x-4 transition-transform duration-1000 group-hover:translate-x-0 group-hover:text-nordic-gold/20">
                        {String(i + 1).padStart(2, '0')}
                      </div>

                      <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                        <h4 className="text-3xl font-bold text-white mb-6 font-playfair leading-tight">
                          {sub.title}
                        </h4>

                        {/* Elegant reveal for description */}
                        <div className="overflow-hidden">
                          <p className="text-white/70 text-lg font-light leading-relaxed mb-8 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100 transform translate-y-4 group-hover:translate-y-0">
                            {sub.description}
                          </p>
                        </div>

                        {/* Interactive underline/arrow */}
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-px bg-nordic-gold group-hover:w-16 transition-all duration-700" />
                          <span className="text-[10px] uppercase tracking-[0.3em] text-nordic-gold font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200">
                            {lang === 'da' ? 'Læs mere' : 'Learn more'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Top Accent line reveal */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-nordic-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-40 bg-nordic-navy text-white text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
             <Image src="/images/movers.jpg" alt="background" fill className="object-cover" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-xs uppercase tracking-[0.5em] text-nordic-gold font-bold mb-12">Nordic Handyman</h2>
            <h3 className="text-4xl md:text-7xl font-bold mb-12 font-playfair leading-tight">{t.ctaSection.title}</h3>
            <p className="text-2xl text-white/60 font-light mb-16 max-w-2xl mx-auto leading-relaxed">{t.ctaSection.subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href={`/kontakt?service=${slug}`}>
                <Button size="lg" className="bg-nordic-gold text-white hover:bg-white hover:text-nordic-navy rounded-none uppercase tracking-widest px-12 py-9 text-xs font-bold transition-all duration-500">
                  {t.nav.requestConsultation}
                </Button>
              </Link>
              <a href="tel:+4571873367" className="text-sm font-bold uppercase tracking-[0.3em] border-b border-white/20 hover:border-nordic-gold pb-2 transition-all duration-500">
                {t.ctaSection.call}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Simplified Editorial Footer */}
      <footer className="bg-white text-nordic-navy py-32 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="max-w-sm">
            <Image
              src="/images/Nordic Handyman Logo.png"
              alt="Nordic Handyman"
              width={200}
              height={45}
              className="mb-8"
            />
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Eksklusiv ejendomspleje og concierge-service til private hjem, ambassader og internationale organisationer.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-16">
            <div>
              <h5 className="text-[10px] uppercase tracking-widest font-bold text-nordic-navy mb-6">Hovedkontor</h5>
              <p className="text-slate-400 text-sm font-light leading-loose">
                Strandvejen 100<br/>2900 Hellerup<br/>Danmark
              </p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-widest font-bold text-nordic-navy mb-6">Kontakt</h5>
              <p className="text-slate-400 text-sm font-light leading-loose">
                +45 71 87 33 67<br/>nordichandymandk@gmail.com
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-400 text-[10px] uppercase tracking-widest">
            © 2026 Nordic Handyman. {t.footer.rights}
          </p>
          <div className="flex gap-12 text-[10px] uppercase tracking-widest font-bold text-nordic-navy/40">
            <span>Privatlivspolitik</span>
            <span>Betingelser</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
