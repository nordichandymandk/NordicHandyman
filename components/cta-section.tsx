'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';
import { toast } from 'sonner';
import { Sparkles, Loader2 } from 'lucide-react';

const carouselData = [
  { slug: 'ejendomspleje', img: '/images/ejendomspleje-new.jpg' },
  { slug: 'ejendomspleje', img: '/images/Carpenter.jpg' },
  { slug: 'ejendomspleje', img: '/images/Electrician.jpg' },
  { slug: 'havepleje', img: '/images/Gardner.jpg' },
  { slug: 'flytning', img: '/images/Painter.jpg' },
  { slug: 'ejendomspleje', img: '/images/VVS.jpg' },
  { slug: 'havepleje', img: '/images/Window cleaner.jpg' },
  { slug: 'flytning', img: '/images/funiture assemby.jpg' },
  { slug: 'flytning', img: '/images/movers.jpg' },
  { slug: 'ambassadeservice', img: '/images/ambassadeservice-new.jpg' },
];

const col1Data = [...carouselData.slice(0, 6), ...carouselData.slice(0, 6)];
const col2Data = [...carouselData.slice(4, 10), ...carouselData.slice(4, 10)];
const col3Data = [...carouselData.slice(7), ...carouselData.slice(0, 3), ...carouselData.slice(7), ...carouselData.slice(0, 3)];

export function CTASection() {
  const [ctaContactInfo, setCtaContactInfo] = useState('');
  const [isCtaSubmitting, setIsCtaSubmitting] = useState(false);
  const { lang, t } = useLanguage();

  const validateContactInfo = (info: string) => {
    const isEmail = info.includes('@');
    const isPhone = info.replace(/\s/g, '').length >= 8 && /^\+?[\d\s]+$/.test(info);
    return isEmail || isPhone;
  };

  const handleLeadCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ctaContactInfo) return;

    if (!validateContactInfo(ctaContactInfo)) {
      toast.error(lang === 'da'
        ? 'Indtast venligst en gyldig e-mail eller et telefonnummer.'
        : 'Please enter a valid email or phone number.');
      return;
    }

    setIsCtaSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact_info: ctaContactInfo,
          source: 'cta_capture',
          language: lang,
        }),
      });

      if (!response.ok) {
        const err = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(err.error || 'Request failed');
      }

      toast.success(lang === 'da' ? 'Tak! Vi kontakter dig snarest.' : 'Thank you! We will contact you shortly.');
      setCtaContactInfo('');
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error(lang === 'da' ? 'Der opstod en fejl. Prøv venligst igen.' : 'An error occurred. Please try again.');
    } finally {
      setIsCtaSubmitting(false);
    }
  };

  return (
    <section className="bg-[#E9F1F8] py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-nordic-navy mb-6 leading-tight">
              {t.ctaSection.title}
            </h2>
            <p className="font-inter text-lg text-slate-600 mb-10 leading-relaxed">
              {t.ctaSection.subtitle}
            </p>

            <form onSubmit={handleLeadCapture} className="flex flex-col sm:flex-row gap-4 mb-12">
              <Input
                type="text"
                required
                placeholder={t.ctaSection.inputPlaceholder}
                value={ctaContactInfo}
                onChange={(e) => setCtaContactInfo(e.target.value)}
                className="h-14 bg-white border-slate-200 text-nordic-navy rounded-none focus-visible:ring-nordic-gold font-inter flex-1"
              />
              <Button
                type="submit"
                disabled={isCtaSubmitting}
                className="h-14 px-8 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-widest transition-all duration-500 disabled:opacity-70"
              >
                {isCtaSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : t.ctaSection.submit}
              </Button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
              {t.ctaSection.benefits.map((benefit: string, index: number) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-nordic-gold/20 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-nordic-gold" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-wider text-nordic-navy/70">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 relative h-[700px] hidden lg:flex gap-4 overflow-hidden">
            <div className="flex-1 space-y-4 animate-scroll-down py-4">
              {col1Data.map((item, i) => (
                <Link key={`col1-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full overflow-hidden shadow-xl group">
                  <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </Link>
              ))}
            </div>

            <div className="flex-1 space-y-4 animate-scroll-up py-4 mt-[-200px]">
              {col2Data.map((item, i) => (
                <Link key={`col2-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full overflow-hidden shadow-xl border-4 border-white group">
                  <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </Link>
              ))}
            </div>

            <div className="flex-1 space-y-4 animate-scroll-down py-4">
              {col3Data.map((item, i) => (
                <Link key={`col3-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full overflow-hidden shadow-xl group">
                  <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                </Link>
              ))}
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#E9F1F8] via-transparent to-[#E9F1F8] pointer-events-none z-20" />
          </div>

          <div className="lg:hidden order-1 -mx-4 overflow-x-auto no-scrollbar flex snap-x snap-mandatory gap-4 px-4 pb-12">
            {carouselData.map((item, i) => (
              <Link
                key={`mobile-carousel-${i}`}
                href={`/services/${item.slug}`}
                className="min-w-[280px] aspect-[3/4] relative overflow-hidden shadow-xl snap-center flex-shrink-0 group"
              >
                <Image
                  src={item.img}
                  alt="Service"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy/90 via-nordic-navy/20 to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="w-8 h-px bg-nordic-gold mb-4" />
                  <h4 className="text-white font-playfair text-2xl capitalize leading-tight">{item.slug.replace('-', ' ')}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
