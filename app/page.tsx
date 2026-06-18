'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import {
  Shield,
  Sparkles, UserCheck, Briefcase, Mail, Globe, Loader2
} from 'lucide-react';

export default function Home() {
  const [contactInfo, setContactInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const luxuryServices = [
    {
      slug: 'ejendomspleje',
      image: '/images/Brick layer.jpg',
      data: t.services.items.ejendomspleje
    },
    {
      slug: 'havepleje',
      image: '/images/Gardner.jpg',
      data: t.services.items.havepleje
    },
    {
      slug: 'bilpleje',
      image: '/images/Hero section Cover - Nordic handyman .jpg',
      data: t.services.items.bilpleje
    },
    {
      slug: 'ambassadeservice',
      image: '/images/Nordic Handyman.jpg',
      data: t.services.items.ambassadeservice
    }
  ];

  const handleLeadCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactInfo) return;

    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from('leads')
        .insert([{ contact_info: contactInfo, source: 'hero_capture', language: lang }]);

      if (error) throw error;

      toast.success(lang === 'da' ? 'Tak! Vi kontakter dig snarest.' : 'Thank you! We will contact you shortly.');
      setContactInfo('');
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error(lang === 'da' ? 'Der opstod en fejl. Prøv venligst igen.' : 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <Link href="#services" className="text-[10px] font-bold tracking-[0.2em] text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.propertyCare}
                </Link>
                <Link href="#services" className="text-[10px] font-bold tracking-[0.2em] text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.gardenPark}
                </Link>
                <Link href="#services" className="text-[10px] font-bold tracking-[0.2em] text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.detailing}
                </Link>
                <Link href="#services" className="text-[10px] font-bold tracking-[0.2em] text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.diplomatic}
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <button
                onClick={() => setLang(lang === 'da' ? 'en' : 'da')}
                className="flex items-center gap-2 text-xs font-bold text-nordic-navy/60 hover:text-nordic-navy transition-colors uppercase tracking-widest"
              >
                <Globe className="w-4 h-4" />
                {lang === 'da' ? 'EN' : 'DA'}
              </button>
              <Link href="/kontakt">
                <Button variant="outline" className="hidden sm:flex border-nordic-navy text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none px-8 h-12 uppercase tracking-widest text-[10px] font-bold transition-all duration-500">
                  {t.nav.requestConsultation}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Visual Background - YouTube Video */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <iframe
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2"
            src="https://www.youtube.com/embed/kkXMd1lIQuM?autoplay=1&mute=1&controls=0&loop=1&playlist=kkXMd1lIQuM&showinfo=0&rel=0&modestbranding=1"
            title="Nordic Handyman Luxury Background"
            frameBorder="0"
            allow="autoplay; fullscreen"
          />
        </div>

        <div className="relative z-20 max-w-6xl mx-auto px-4 lg:px-8 text-center text-white py-20">
          <h1 className="font-playfair text-5xl md:text-6xl lg:text-8xl mb-10 leading-[1.1] tracking-tight">
            {t.hero.headline}
          </h1>
          <p className="font-inter text-lg md:text-xl lg:text-2xl font-light mb-16 max-w-4xl mx-auto text-white/90 leading-relaxed tracking-wide">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col items-center gap-10">
            <form onSubmit={handleLeadCapture} className="w-full max-w-2xl group">
              <div className="flex flex-col sm:flex-row gap-0 border border-white/30 backdrop-blur-xl bg-black/30 focus-within:border-nordic-gold transition-all shadow-2xl">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-nordic-gold" />
                  </div>
                  <Input
                    type="text"
                    required
                    placeholder={t.hero.inputPlaceholder}
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    className="w-full pl-16 h-24 bg-transparent border-none text-white placeholder:text-white/50 text-base md:text-lg rounded-none focus-visible:ring-0 focus-visible:ring-offset-0 font-inter"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-24 sm:w-72 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-none transition-all duration-700 disabled:opacity-70"
                >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t.hero.ctaConcierge}
                </Button>
              </div>
            </form>

            <Link href="#services" className="group flex flex-col items-center gap-4 text-white/50 hover:text-white transition-colors duration-500">
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold">{t.hero.ctaExplore}</span>
              <div className="w-px h-16 bg-gradient-to-b from-nordic-gold to-transparent group-hover:h-24 transition-all duration-700" />
            </Link>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Trust & Security Banner */}
      <section className="bg-nordic-navy py-12 px-4 border-y border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-16 lg:justify-between items-center text-white/90 uppercase tracking-[0.3em] text-[10px] font-bold">
          <div className="flex items-center gap-4 group">
            <Shield className="w-5 h-5 text-nordic-gold group-hover:scale-110 transition-transform" />
            <span className="border-b border-transparent group-hover:border-nordic-gold/30 pb-1 transition-all">{t.banners.pet}</span>
          </div>
          <div className="flex items-center gap-4 group">
            <Briefcase className="w-5 h-5 text-nordic-gold group-hover:scale-110 transition-transform" />
            <span className="border-b border-transparent group-hover:border-nordic-gold/30 pb-1 transition-all">{t.banners.vat}</span>
          </div>
          <div className="flex items-center gap-4 group">
            <UserCheck className="w-5 h-5 text-nordic-gold group-hover:scale-110 transition-transform" />
            <span className="border-b border-transparent group-hover:border-nordic-gold/30 pb-1 transition-all">{t.banners.insurance}</span>
          </div>
        </div>
      </section>

      {/* The Golden Standards */}
      <section className="py-48 px-4 bg-[#fcfcfc] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-nordic-navy/10 to-transparent" />

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-32">
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-10">
              {t.values.title}
            </h2>
            <h3 className="font-playfair text-4xl md:text-7xl text-nordic-navy max-w-4xl leading-tight">
              {t.values.subtitle}
            </h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-32">
            <div className="group">
              <div className="mb-12 relative">
                <Shield className="w-12 h-12 text-nordic-gold/30 group-hover:text-nordic-gold transition-all duration-700 transform group-hover:scale-110" />
                <span className="absolute -top-6 -left-6 text-6xl font-playfair text-nordic-navy/5 group-hover:text-nordic-navy/[0.08] transition-colors">01</span>
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-8">
                {t.values.discretion.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-lg tracking-wide">
                {t.values.discretion.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-12 relative">
                <Sparkles className="w-12 h-12 text-nordic-gold/30 group-hover:text-nordic-gold transition-all duration-700 transform group-hover:scale-110" />
                <span className="absolute -top-6 -left-6 text-6xl font-playfair text-nordic-navy/5 group-hover:text-nordic-navy/[0.08] transition-colors">02</span>
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-8">
                {t.values.quality.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-lg tracking-wide">
                {t.values.quality.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-12 relative">
                <UserCheck className="w-12 h-12 text-nordic-gold/30 group-hover:text-nordic-gold transition-all duration-700 transform group-hover:scale-110" />
                <span className="absolute -top-6 -left-6 text-6xl font-playfair text-nordic-navy/5 group-hover:text-nordic-navy/[0.08] transition-colors">03</span>
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-8">
                {t.values.contact.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-lg tracking-wide">
                {t.values.contact.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section id="services" className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-[0.4em] text-nordic-gold font-bold mb-6">
                {t.services.title}
              </h2>
              <h3 className="font-serif text-4xl md:text-6xl text-nordic-navy">
                {t.services.subtitle}
              </h3>
            </div>
            <Link href="/kontakt" className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-navy border-b border-nordic-gold/40 pb-2 hover:border-nordic-gold transition-all duration-500">
              {t.services.viewAll}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {luxuryServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group relative block overflow-hidden bg-slate-950 aspect-[3/4] shadow-2xl">
                <Image
                  src={service.image}
                  alt={service.data.name}
                  fill
                  className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1500ms] ease-out opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy via-nordic-navy/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />

                <div className="absolute inset-0 p-10 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-1000 ease-out">
                  <div className="w-10 h-px bg-nordic-gold mb-8 group-hover:w-20 transition-all duration-1000" />
                  <h4 className="font-playfair text-2xl md:text-3xl text-white mb-6 leading-tight">{service.data.name}</h4>
                  <p className="text-white/0 group-hover:text-white/90 font-inter font-light leading-relaxed text-xs uppercase tracking-[0.2em] transition-all duration-1000 delay-100 max-h-0 group-hover:max-h-32 overflow-hidden">
                    {service.data.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action: The Concierge Experience */}
      <section className="relative min-h-[800px] flex items-center bg-nordic-navy overflow-hidden">
        {/* Background Animated Carousel */}
        <div className="absolute inset-0 z-0 opacity-20 flex gap-4 px-4 overflow-hidden pointer-events-none">
          {/* Column 1 */}
          <div className="flex-1 flex flex-col gap-4 animate-scroll-up">
            {[
              '/images/Brick layer.jpg',
              '/images/Gardner.jpg',
              '/images/Hero section Cover - Nordic handyman .jpg',
              '/images/Nordic Handyman.jpg',
              '/images/Painter.jpg',
              '/images/Brick layer.jpg',
              '/images/Gardner.jpg',
              '/images/Hero section Cover - Nordic handyman .jpg',
              '/images/Nordic Handyman.jpg',
              '/images/Painter.jpg',
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] w-full overflow-hidden border border-white/10">
                <Image src={src} alt="Property Care" fill className="object-cover grayscale" />
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex-1 hidden md:flex flex-col gap-4 animate-scroll-down">
            {[
              '/images/VVS.jpg',
              '/images/Electrician.jpg',
              '/images/Carpenter.jpg',
              '/images/Window cleaner.jpg',
              '/images/Plastering.jpg',
              '/images/VVS.jpg',
              '/images/Electrician.jpg',
              '/images/Carpenter.jpg',
              '/images/Window cleaner.jpg',
              '/images/Plastering.jpg',
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] w-full overflow-hidden border border-white/10">
                <Image src={src} alt="Estate Maintenance" fill className="object-cover grayscale" />
              </div>
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex-1 hidden lg:flex flex-col gap-4 animate-scroll-up">
            {[
              '/images/Brick layer (2).jpg',
              '/images/Electrician (2).jpg',
              '/images/Cleaner.jpg',
              '/images/funiture assemby.jpg',
              '/images/movers.jpg',
              '/images/Brick layer (2).jpg',
              '/images/Electrician (2).jpg',
              '/images/Cleaner.jpg',
              '/images/funiture assemby.jpg',
              '/images/movers.jpg',
            ].map((src, i) => (
              <div key={i} className="relative aspect-[3/4] w-full overflow-hidden border border-white/10">
                <Image src={src} alt="Concierge Services" fill className="object-cover grayscale" />
              </div>
            ))}
          </div>
        </div>

        {/* Content Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-nordic-navy via-nordic-navy/90 to-transparent z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-4 lg:px-8 w-full py-32">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-10 text-white leading-[1.15]">
              {t.ctaSection.title}
            </h2>
            <p className="text-xl mb-14 text-white/60 font-light leading-relaxed tracking-wide">
              {t.ctaSection.text}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/kontakt">
                <Button size="lg" className="bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white text-[10px] font-bold uppercase tracking-[0.3em] px-16 py-10 rounded-none transition-all duration-500">
                  {t.ctaSection.book}
                </Button>
              </Link>
              <a href="tel:+4571873367">
                <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-[10px] font-bold uppercase tracking-[0.3em] px-16 py-10 rounded-none transition-all duration-500">
                  {t.ctaSection.call}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white text-nordic-navy py-24 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={200}
                height={45}
                className="mb-10"
              />
              <p className="text-slate-500 font-light text-lg max-w-md mb-10 leading-relaxed">
                {t.footer.about}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-nordic-gold">Services</h4>
              <ul className="space-y-4 text-slate-600 font-light">
                <li><Link href="#services" className="hover:text-nordic-navy transition-colors">{t.nav.propertyCare}</Link></li>
                <li><Link href="#services" className="hover:text-nordic-navy transition-colors">{t.nav.gardenPark}</Link></li>
                <li><Link href="#services" className="hover:text-nordic-navy transition-colors">{t.nav.detailing}</Link></li>
                <li><Link href="#services" className="hover:text-nordic-navy transition-colors">{t.nav.diplomatic}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-widest mb-8 text-nordic-gold">Information</h4>
              <ul className="space-y-4 text-slate-600 font-light">
                <li><Link href="/om-os" className="hover:text-nordic-navy transition-colors">{lang === 'da' ? 'Vores Vision' : 'Our Vision'}</Link></li>
                <li><Link href="/kontakt" className="hover:text-nordic-navy transition-colors">{lang === 'da' ? 'Privatlivspolitik' : 'Privacy Policy'}</Link></li>
                <li><Link href="/kontakt" className="hover:text-nordic-navy transition-colors">{lang === 'da' ? 'Kontakt' : 'Contact'}</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-xs uppercase tracking-widest">
            <p>© 2026 Nordic Handyman. {t.footer.rights}</p>
            <p>Hellerup • Strandvejen • Nordhavn • København</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
