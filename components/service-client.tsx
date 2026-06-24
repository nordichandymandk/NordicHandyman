'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { getServiceKey } from '@/lib/service-utils';
import {
  ChevronLeft, Shield, Sparkles, UserCheck, Globe, ArrowRight, CheckCircle2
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
    'ejendomspleje': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80',
    'havepleje': 'https://images.unsplash.com/photo-1558904541-efa8c1965f1e?auto=format&fit=crop&q=80',
    'flytning': 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80',
    'ambassadeservice': 'https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&q=80'
  };

  const currentImage = images[slug] || '/images/nordic-handyman.jpg';

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-nordic-gold selection:text-white">
      {/* Luxury Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-24">
            <div className="flex items-center gap-16">
              <Link href="/" className="flex items-center group transition-transform duration-500 hover:scale-[1.02]">
                <Image
                  src="/images/Nordic Handyman Logo.png"
                  alt="Nordic Handyman"
                  width={200}
                  height={45}
                  className="h-9 w-auto"
                />
              </Link>
              <div className="hidden xl:flex items-center gap-10">
                {[
                  { name: t.nav.propertyCare, href: '/services/ejendomspleje' },
                  { name: t.nav.gardenPark, href: '/services/havepleje' },
                  { name: t.nav.moving, href: '/services/flytning' },
                  { name: t.nav.diplomatic, href: '/services/ambassadeservice' }
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-[10px] font-bold tracking-[0.25em] transition-all duration-500 uppercase hover:text-nordic-gold ${slug === item.href.split('/').pop() ? 'text-nordic-gold' : 'text-nordic-navy/70'}`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-8">
              <button
                onClick={() => setLang(lang === 'da' ? 'en' : 'da')}
                className="flex items-center gap-2 text-[10px] font-bold text-nordic-navy/40 hover:text-nordic-gold transition-colors uppercase tracking-[0.3em]"
              >
                <Globe className="w-3 h-3" />
                {lang === 'da' ? 'English' : 'Dansk'}
              </button>
              <Link href={`/kontakt?service=${slug}`}>
                <Button className="hidden sm:flex bg-nordic-navy hover:bg-nordic-gold text-white rounded-none px-10 h-14 uppercase tracking-[0.3em] text-[10px] font-bold transition-all duration-700 shadow-xl shadow-nordic-navy/10">
                  {t.nav.requestConsultation}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Cinematic Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-slate-950/40 z-10" />
          <Image
            src={currentImage}
            alt={service.name}
            fill
            className="object-cover scale-110 animate-slow-zoom"
            priority
          />
          <div className="relative z-20 text-center text-white px-6 max-w-6xl">
            <div className="inline-block mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Link href="/#services" className="inline-flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.6em] text-white/60 hover:text-nordic-gold transition-all duration-500 group">
                <ChevronLeft className="w-3 h-3 transform group-hover:-translate-x-1 transition-transform" />
                {lang === 'da' ? 'Vores Ekspertise' : 'Our Expertise'}
              </Link>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif mb-12 tracking-tight leading-[1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
              {service.name}
            </h1>
            <div className="w-24 h-1 bg-nordic-gold mx-auto animate-in fade-in zoom-in duration-1000 delay-300" />
          </div>

          {/* Bottom Fade */}
          <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-white to-transparent z-20" />

          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4 opacity-40">
            <span className="text-[9px] uppercase tracking-[0.5em] text-white font-bold">Scroll</span>
            <div className="w-px h-12 bg-white" />
          </div>
        </section>

        {/* Editorial Introduction */}
        <section className="py-40 lg:py-60 px-6 bg-white relative">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-24 items-start">
              <div className="lg:col-span-7">
                <h2 className="text-[11px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-12 flex items-center gap-4">
                  <span className="w-12 h-px bg-nordic-gold" />
                  {lang === 'da' ? 'Eksklusivitet & Præcision' : 'Exclusivity & Precision'}
                </h2>
                <h3 className="text-4xl md:text-6xl lg:text-7xl font-serif text-nordic-navy mb-16 leading-[1.1] tracking-tight">
                  {lang === 'da' ? 'Vi forstår værdien af detaljen.' : 'Understanding the value of detail.'}
                </h3>
                <div className="prose prose-xl prose-slate max-w-none">
                  <p className="text-xl md:text-2xl text-slate-500 font-light leading-relaxed mb-16 font-serif italic">
                    {service.text}
                  </p>
                  <p className="text-lg text-slate-400 font-light leading-relaxed mb-20 font-sans tracking-wide max-w-3xl">
                    {lang === 'da'
                      ? 'Hos Nordic Handyman forener vi teknisk overlegenhed med en dyb respekt for vores klienters privatliv. Hver opgave håndteres med White Glove præcision, uanset om det drejer sig om diskret vedligeholdelse af en luksusvilla eller logistikken bag en ambassadeflytning.'
                      : 'At Nordic Handyman, we unite technical superiority with a profound respect for our clients\' privacy. Every task is handled with White Glove precision, whether it involves discreet maintenance of a luxury villa or the complex logistics of an embassy relocation.'}
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-12 lg:gap-16">
                  {[
                    { icon: Shield, title: t.values.discretion.title, text: lang === 'da' ? 'PET-egnethed & Fortrolighed.' : 'Security-vetted & NDA protocols.' },
                    { icon: Sparkles, title: t.values.quality.title, text: lang === 'da' ? 'Mesterlig finish.' : 'Masterful finishing.' },
                    { icon: UserCheck, title: t.values.contact.title, text: lang === 'da' ? 'Dedikeret Estate Manager.' : 'Dedicated Estate Manager.' }
                  ].map((item, i) => (
                    <div key={i} className="group">
                      <div className="mb-8 flex items-center justify-between">
                        <item.icon className="w-8 h-8 text-nordic-gold/40 group-hover:text-nordic-gold transition-colors duration-500" />
                        <span className="text-[10px] font-serif italic text-slate-200">0{i+1}</span>
                      </div>
                      <h4 className="font-bold text-nordic-navy uppercase tracking-[0.25em] text-[10px] mb-4">{item.title}</h4>
                      <p className="text-slate-400 text-sm font-light leading-relaxed font-sans">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-40">
                <div className="bg-nordic-navy p-12 md:p-16 text-white relative overflow-hidden group shadow-2xl">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-nordic-gold/10 -mr-32 -mt-32 rounded-full blur-[100px] transition-transform duration-1000 group-hover:scale-150" />

                  <div className="relative z-10">
                    <h4 className="text-[11px] uppercase tracking-[0.5em] text-nordic-gold font-bold mb-10">
                      Concierge
                    </h4>
                    <h5 className="text-4xl md:text-5xl font-serif mb-10 leading-tight">
                      {lang === 'da' ? 'Privat Konsultation' : 'Private Consultation'}
                    </h5>
                    <p className="text-white/50 mb-16 font-light leading-relaxed text-lg font-sans">
                      {lang === 'da'
                        ? 'Vi værdsætter jeres diskretion. Kontakt os for en uforpligtende samtale om jeres ejendoms behov.'
                        : 'We value your discretion. Contact us for a non-binding conversation about your property\'s requirements.'}
                    </p>

                    <div className="space-y-6">
                      <Link href={`/kontakt?service=${slug}`} className="block">
                        <Button className="w-full h-20 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white rounded-none uppercase tracking-[0.3em] text-[10px] font-bold transition-all duration-700 group">
                          <span className="group-hover:translate-x-1 transition-transform inline-block">
                            {t.nav.requestConsultation}
                          </span>
                        </Button>
                      </Link>
                      <a href="tel:+4571873367" className="flex items-center justify-center gap-4 w-full h-20 border border-white/10 hover:border-nordic-gold hover:bg-white/5 transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold">
                        <ArrowRight className="w-4 h-4 text-nordic-gold" />
                        {t.ctaSection.call}
                      </a>
                    </div>

                    <div className="mt-16 pt-12 border-t border-white/10 flex items-center justify-between gap-8">
                       <div className="flex items-center gap-4">
                          <CheckCircle2 className="w-5 h-5 text-nordic-gold" />
                          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">Security Cleared</span>
                       </div>
                       <div className="h-4 w-px bg-white/10" />
                       <div className="flex items-center gap-4">
                          <CheckCircle2 className="w-5 h-5 text-nordic-gold" />
                          <span className="text-[10px] uppercase tracking-[0.2em] text-white/60 font-bold">VAT-Exempt Billing</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The White Glove Process */}
        <section className="py-48 bg-[#f9f9f9] overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-px bg-slate-100" />
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center text-center mb-32">
              <h2 className="text-[11px] uppercase tracking-[0.7em] text-nordic-gold font-bold mb-10">
                {t.process.subtitle}
              </h2>
              <h3 className="font-serif text-5xl md:text-8xl text-nordic-navy max-w-5xl leading-tight tracking-tight">
                {t.process.title}
              </h3>
            </div>

            <div className="grid md:grid-cols-4 gap-12 lg:gap-20 relative">
              {/* Process Line */}
              <div className="hidden md:block absolute top-28 left-0 w-full h-[1px] bg-slate-200 z-0" />

              {t.process.steps.map((step: any, i: number) => (
                <div key={i} className="relative z-10 group">
                  <div className="w-24 h-24 bg-white border border-slate-100 flex items-center justify-center text-nordic-gold font-serif text-3xl mb-12 group-hover:bg-nordic-navy group-hover:text-white group-hover:border-nordic-navy transition-all duration-1000 shadow-xl shadow-slate-200/50">
                    {step.number}
                  </div>
                  <h4 className="font-serif text-3xl text-nordic-navy mb-8 group-hover:text-nordic-gold transition-colors duration-700">
                    {step.title}
                  </h4>
                  <p className="text-slate-500 font-light leading-relaxed font-sans text-lg">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Editorial Sub-services Grid */}
        {service.subServices && (
          <section className="py-60 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12 border-b border-slate-100 pb-20">
                <div className="max-w-3xl">
                  <h2 className="text-[11px] uppercase tracking-[0.7em] text-nordic-gold font-bold mb-12">
                    {lang === 'da' ? 'Vores Specialer' : 'Our Specialties'}
                  </h2>
                  <h3 className="text-5xl md:text-8xl font-serif text-nordic-navy tracking-tighter leading-none">
                    {lang === 'da' ? 'Omfattende Løsninger' : 'Comprehensive Solutions'}
                  </h3>
                </div>
                <div className="md:w-1/3">
                  <p className="text-slate-400 font-light text-lg leading-relaxed font-serif italic">
                    {lang === 'da'
                      ? 'Skræddersyet til at imødekomme de højeste standarder for kvalitet og præcision.'
                      : 'Tailored to meet the highest standards of quality and precision.'}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
                {service.subServices.map((sub, i) => {
                  const isLarge = i % 4 === 0 || i % 4 === 3;
                  const colSpan = isLarge ? 'md:col-span-7' : 'md:col-span-5';
                  const height = isLarge ? 'h-[600px] md:h-[900px]' : 'h-[600px] md:h-[750px]';

                  return (
                    <div key={i} className={`${colSpan} group relative flex flex-col ${height} overflow-hidden bg-slate-950`}>
                      <div className="absolute inset-0 z-0">
                        <Image
                          src={sub.image}
                          alt={sub.title}
                          fill
                          className="object-cover transition-transform duration-[4000ms] ease-out group-hover:scale-110 opacity-70 group-hover:opacity-90 grayscale-[20%] group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />
                      </div>

                      <div className="relative z-10 flex flex-col h-full p-12 md:p-16 justify-between">
                        <div className="flex justify-between items-start">
                          <div className="text-7xl md:text-9xl font-serif italic text-white/5 select-none transform transition-all duration-1000 group-hover:text-nordic-gold/10 group-hover:-translate-y-2">
                            {String(i + 1).padStart(2, '0')}
                          </div>
                          <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:border-nordic-gold transition-colors duration-1000">
                             <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-nordic-gold transform group-hover:rotate-[-45deg] transition-all duration-700" />
                          </div>
                        </div>

                        <div className="transform translate-y-8 group-hover:translate-y-0 transition-all duration-1000 ease-out">
                          <h4 className={`${isLarge ? 'text-4xl md:text-6xl' : 'text-3xl md:text-4xl'} font-serif text-white mb-10 leading-[1.1] tracking-tight`}>
                            {sub.title}
                          </h4>

                          <div className="max-h-0 group-hover:max-h-64 overflow-hidden transition-all duration-[1000ms] ease-in-out opacity-0 group-hover:opacity-100">
                            <p className="text-white/60 text-lg font-light leading-relaxed mb-12 font-sans tracking-wide max-w-lg">
                              {sub.description}
                            </p>
                            <Link href={`/kontakt?service=${slug}&sub=${sub.title.toLowerCase()}`} className="inline-flex items-center gap-6 group/btn">
                              <span className="text-[10px] uppercase tracking-[0.5em] text-nordic-gold font-bold">
                                {lang === 'da' ? 'Anmod om detaljer' : 'Request Details'}
                              </span>
                              <div className="w-12 h-px bg-nordic-gold group-hover/btn:w-20 transition-all duration-700" />
                            </Link>
                          </div>
                        </div>
                      </div>

                      {/* Hover Progress Bar */}
                      <div className="absolute bottom-0 left-0 w-full h-1 bg-nordic-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left" />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Dramatic Final CTA */}
        <section className="py-60 md:py-80 bg-nordic-navy relative overflow-hidden">
          {/* Background Pattern/Image */}
          <div className="absolute inset-0 z-0">
             <Image src={currentImage} alt="background" fill className="object-cover scale-110 opacity-20 blur-sm" />
             <div className="absolute inset-0 bg-nordic-navy/90" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-[11px] uppercase tracking-[0.8em] text-nordic-gold font-bold mb-20 animate-pulse">
              Nordic Handyman Concierge
            </h2>
            <h3 className="text-5xl md:text-9xl font-serif text-white mb-20 leading-[1] tracking-tighter">
              {t.ctaSection.title}
            </h3>
            <p className="text-xl md:text-3xl text-white/50 font-light mb-24 max-w-4xl mx-auto leading-relaxed font-serif italic">
              &quot;{t.ctaSection.subtitle}&quot;
            </p>

            <div className="flex flex-col items-center gap-16">
              <Link href={`/kontakt?service=${slug}`}>
                <Button className="bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white rounded-none uppercase tracking-[0.5em] px-20 h-28 text-[11px] font-bold transition-all duration-1000 shadow-2xl shadow-black/40 group">
                  <span className="relative z-10">{t.nav.requestConsultation}</span>
                </Button>
              </Link>

              <div className="flex flex-col md:flex-row items-center gap-12 text-[10px] font-bold uppercase tracking-[0.4em]">
                <a href="tel:+4571873367" className="text-white/40 hover:text-nordic-gold transition-colors duration-500 flex items-center gap-4">
                  <span className="w-12 h-px bg-white/10" />
                  {t.ctaSection.call}
                </a>
                <span className="hidden md:block text-white/10">•</span>
                <span className="text-white/40 flex items-center gap-4">
                  Available 24/7 for Contract Clients
                  <span className="w-12 h-px bg-white/10" />
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Luxury Editorial Footer */}
      <footer className="bg-white text-nordic-navy py-40 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-20 mb-40">
            <div className="md:col-span-5">
              <Link href="/" className="inline-block mb-16">
                <Image
                  src="/images/Nordic Handyman Logo.png"
                  alt="Nordic Handyman"
                  width={220}
                  height={50}
                />
              </Link>
              <p className="text-slate-400 font-light text-xl max-w-md leading-relaxed font-serif italic mb-12">
                {t.footer.about}
              </p>
              <div className="flex gap-8">
                <div className="w-12 h-12 border border-slate-100 flex items-center justify-center text-slate-300 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-500 cursor-pointer">
                   <Globe className="w-4 h-4" />
                </div>
                <div className="w-12 h-12 border border-slate-100 flex items-center justify-center text-slate-300 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-500 cursor-pointer">
                   <Shield className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-10">
                <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">Navigation</h5>
                <ul className="space-y-6 text-xs font-bold uppercase tracking-[0.2em] text-nordic-navy/40">
                  <li className="hover:text-nordic-gold transition-colors cursor-pointer">Services</li>
                  <li className="hover:text-nordic-gold transition-colors cursor-pointer">Om os</li>
                  <li className="hover:text-nordic-gold transition-colors cursor-pointer">Kontakt</li>
                  <li className="hover:text-nordic-gold transition-colors cursor-pointer">FAQ</li>
                </ul>
              </div>
              <div className="space-y-10">
                <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">Office</h5>
                <p className="text-slate-400 text-sm font-light leading-loose font-sans">
                  Strandvejen 100<br/>2900 Hellerup<br/>Danmark
                </p>
              </div>
              <div className="space-y-10 col-span-2 md:col-span-1">
                <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">Concierge</h5>
                <p className="text-slate-400 text-sm font-light leading-loose font-sans">
                  +45 71 87 33 67<br/>nordichandymandk@gmail.com
                </p>
              </div>
            </div>
          </div>

          <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12 text-slate-300 text-[10px] font-bold uppercase tracking-[0.5em]">
            <p>© 2026 Nordic Handyman. {t.footer.rights}</p>
            <div className="flex gap-16">
              <span className="hover:text-nordic-gold cursor-pointer transition-colors">Privatliv</span>
              <span className="hover:text-nordic-gold cursor-pointer transition-colors">Cookies</span>
              <span className="hover:text-nordic-gold cursor-pointer transition-colors">Legal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
