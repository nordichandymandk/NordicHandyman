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
  Sparkles, UserCheck, Briefcase, Mail, Facebook, Instagram, Linkedin, Globe, Loader2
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
                <Link href="#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.propertyCare}
                </Link>
                <Link href="#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.gardenPark}
                </Link>
                <Link href="#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
                  {t.nav.detailing}
                </Link>
                <Link href="#services" className="text-sm font-medium tracking-wide text-nordic-navy hover:text-nordic-gold transition-colors uppercase">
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
                <Button variant="outline" className="hidden sm:flex border-nordic-navy/20 text-nordic-navy hover:bg-nordic-navy hover:text-white rounded-none px-8 h-12 uppercase tracking-widest text-xs transition-all">
                  {t.nav.requestConsultation}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/45 z-10" />

        {/* Visual Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/Hero section Cover - Nordic handyman .jpg"
            alt="Luxury Estate"
            fill
            className="object-cover scale-105"
            priority
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight tracking-tight">
            {t.hero.headline}
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl font-light mb-12 max-w-3xl mx-auto text-white/90 leading-relaxed">
            {t.hero.subheadline}
          </p>

          <div className="flex flex-col items-center gap-8">
            <form onSubmit={handleLeadCapture} className="w-full max-w-md relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Mail className="w-5 h-5 text-white/60" />
              </div>
              <Input
                type="text"
                required
                placeholder={t.hero.inputPlaceholder}
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                className="w-full pl-12 h-16 bg-white/10 backdrop-blur-md border-white/20 text-white placeholder:text-white/60 text-lg rounded-none focus:ring-nordic-gold focus:border-nordic-gold transition-all"
              />
              <div className="mt-4 flex gap-4">
                 <Button
                   type="submit"
                   disabled={isSubmitting}
                   className="flex-1 h-16 bg-white text-nordic-navy hover:bg-nordic-gold hover:text-white text-sm font-bold uppercase tracking-widest rounded-none transition-all disabled:opacity-70"
                 >
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t.hero.ctaConcierge}
                </Button>
                <Link href="#services" className="flex-1">
                  <Button variant="outline" className="w-full h-16 border-white/40 text-white hover:bg-white/10 text-sm font-bold uppercase tracking-widest rounded-none transition-all">
                    {t.hero.ctaExplore}
                  </Button>
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* Trust & Security Banner */}
      <section className="bg-nordic-navy py-8 px-4 border-y border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 lg:justify-between items-center text-white/80 uppercase tracking-[0.2em] text-[10px] font-semibold">
          <div className="flex items-center gap-3">
            <Shield className="w-4 h-4 text-nordic-gold" />
            <span>{t.banners.pet}</span>
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="w-4 h-4 text-nordic-gold" />
            <span>{t.banners.vat}</span>
          </div>
          <div className="flex items-center gap-3">
            <UserCheck className="w-4 h-4 text-nordic-gold" />
            <span>{t.banners.insurance}</span>
          </div>
        </div>
      </section>

      {/* The Golden Standards */}
      <section className="py-32 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-xs uppercase tracking-[0.3em] text-nordic-gold font-bold mb-4">
              {t.values.title}
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-nordic-navy">
              {t.values.subtitle}
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-nordic-navy/10 group-hover:border-nordic-gold transition-colors duration-500">
                <Shield className="w-8 h-8 text-nordic-navy group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-nordic-navy mb-4">
                {t.values.discretion.title}
              </h4>
              <p className="text-slate-600 leading-relaxed font-light">
                {t.values.discretion.text}
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-nordic-navy/10 group-hover:border-nordic-gold transition-colors duration-500">
                <Sparkles className="w-8 h-8 text-nordic-navy group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-nordic-navy mb-4">
                {t.values.quality.title}
              </h4>
              <p className="text-slate-600 leading-relaxed font-light">
                {t.values.quality.text}
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center border border-nordic-navy/10 group-hover:border-nordic-gold transition-colors duration-500">
                <UserCheck className="w-8 h-8 text-nordic-navy group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-nordic-navy mb-4">
                {t.values.contact.title}
              </h4>
              <p className="text-slate-600 leading-relaxed font-light">
                {t.values.contact.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section id="services" className="py-32 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-[0.3em] text-nordic-gold font-bold mb-4">
                {t.services.title}
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-nordic-navy">
                {t.services.subtitle}
              </h3>
            </div>
            <Link href="/kontakt" className="text-sm font-bold uppercase tracking-widest text-nordic-navy border-b-2 border-nordic-gold pb-2 hover:text-nordic-gold transition-colors">
              {t.services.viewAll}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {luxuryServices.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group block">
                <div className="relative h-[450px] mb-8 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.data.name}
                    fill
                    className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-nordic-navy/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="w-12 h-px bg-nordic-gold mb-4 group-hover:w-20 transition-all duration-500" />
                    <h4 className="text-2xl font-bold text-white mb-2">{service.data.name}</h4>
                  </div>
                </div>
                <p className="text-slate-600 font-light leading-relaxed text-sm opacity-80 group-hover:opacity-100 transition-opacity">
                  {service.data.text}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action: The Concierge Experience */}
      <section className="py-32 px-4 bg-nordic-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Image src="/images/Nordic Logo.png" alt="Logo Watermark" fill className="object-contain" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-white">
            {t.ctaSection.title}
          </h2>
          <p className="text-xl mb-12 text-white/70 font-light leading-relaxed">
            {t.ctaSection.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/kontakt">
              <Button size="lg" className="bg-nordic-gold text-white hover:bg-white hover:text-nordic-navy text-sm font-bold uppercase tracking-[0.2em] px-12 py-8 rounded-none transition-all">
                {t.ctaSection.book}
              </Button>
            </Link>
            <a href="tel:+4512345678">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-sm font-bold uppercase tracking-[0.2em] px-12 py-8 rounded-none transition-all">
                {t.ctaSection.call}
              </Button>
            </a>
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
              <div className="flex gap-8">
                <a href="#" className="text-nordic-navy/40 hover:text-nordic-gold transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="text-nordic-navy/40 hover:text-nordic-gold transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="text-nordic-navy/40 hover:text-nordic-gold transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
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
            <p>© 2024 Nordic Handyman. {t.footer.rights}</p>
            <p>Hellerup • Strandvejen • København</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
