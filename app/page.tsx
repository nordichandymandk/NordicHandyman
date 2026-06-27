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
import { ServiceMap } from '@/components/service-map';

const carouselData = [
  { slug: 'murer', img: '/images/Brick layer.jpg' },
  { slug: 'toemrer', img: '/images/Carpenter.jpg' },
  { slug: 'elektriker', img: '/images/Electrician.jpg' },
  { slug: 'havepleje', img: '/images/Gardner.jpg' },
  { slug: 'maler', img: '/images/Painter.jpg' },
  { slug: 'vvs', img: '/images/VVS.jpg' },
  { slug: 'vinduespudsning', img: '/images/Window cleaner.jpg' },
  { slug: 'moebelsamling', img: '/images/funiture assemby.jpg' },
  { slug: 'flytning', img: '/images/movers.jpg' },
  { slug: 'ejendomspleje', img: '/images/ejendomspleje-new.jpg' },
];

const col1Data = [...carouselData.slice(0, 6), ...carouselData.slice(0, 6)];
const col2Data = [...carouselData.slice(4, 10), ...carouselData.slice(4, 10)];
const col3Data = [...carouselData.slice(7), ...carouselData.slice(0, 3), ...carouselData.slice(7), ...carouselData.slice(0, 3)];

export default function Home() {
  const [contactInfo, setContactInfo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { lang, t } = useLanguage();

  const luxuryServices = [
    {
      slug: 'ejendomspleje',
      image: '/images/ejendomspleje-new.jpg',
      data: t.services.items.propertyCare
    },
    {
      slug: 'havepleje',
      image: '/images/park-havepleje-park.jpg',
      data: t.services.items.gardenPark
    },
    {
      slug: 'flytning',
      image: '/images/moving.webp',
      data: t.services.items.moving
    },
    {
      slug: 'ambassadeservice',
      image: '/images/ambassadeservice-new.jpg',
      data: t.services.items.diplomatic
    }
  ];

  const validateContactInfo = (info: string) => {
    // Basic validation for email or phone (at least 8 digits for phone or @ for email)
    const isEmail = info.includes('@');
    const isPhone = info.replace(/\s/g, '').length >= 8 && /^\+?[\d\s]+$/.test(info);
    return isEmail || isPhone;
  };

  const handleLeadCapture = async (e: React.FormEvent, source: string = 'hero_capture') => {
    e.preventDefault();
    const info = contactInfo;
    if (!info) return;

    if (!validateContactInfo(info)) {
      toast.error(lang === 'da'
        ? 'Indtast venligst en gyldig e-mail eller et telefonnummer.'
        : 'Please enter a valid email or phone number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('leads')
        .insert([{ contact_info: info, source: source, language: lang }]);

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
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Visual Background - YouTube Video */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <iframe
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2"
            src="https://www.youtube.com/embed/PeQHZZCI8vQ?autoplay=1&mute=1&controls=0&loop=1&playlist=PeQHZZCI8vQ&showinfo=0&rel=0&modestbranding=1"
            title="Nordic Handyman Luxury Background"
            frameBorder="0"
            allow="autoplay; fullscreen"
          />
        </div>

        <div className="relative z-20 max-w-6xl mx-auto px-4 lg:px-8 text-center text-white py-20">
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-7xl mb-10 leading-[1.1] tracking-tight">
            {t.hero.headline}
          </h1>
          <h2 className="font-inter text-lg md:text-xl lg:text-2xl font-light mb-16 max-w-4xl mx-auto text-white/90 leading-relaxed tracking-wide">
            {t.hero.subheadlinePrefix}
            <span className="inline font-medium">
              {t.hero.subheadlineHighlight.split('').map((char, index) => (
                <span
                  key={index}
                  className="inline animate-shimmer"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {char}
                </span>
              ))}
            </span>
            {t.hero.subheadlineSuffix}
          </h2>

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

    </div>
  );
}
