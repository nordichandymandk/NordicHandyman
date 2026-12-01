'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Loader2, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';

export function CTASection() {
  const [ctaContactInfo, setCtaContactInfo] = useState('');
  const [isCtaSubmitting, setIsCtaSubmitting] = useState(false);
  const { lang } = useLanguage();

  const validateContactInfo = (info: string) => {
    const isEmail = info.includes('@');
    const isPhone = info.replace(/\s/g, '').length >= 8 && /^\+?[\d\s]+$/.test(info);
    return isEmail || isPhone;
  };

  const handleLeadCapture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ctaContactInfo) return;

    if (!validateContactInfo(ctaContactInfo)) {
      toast.error(
        lang === 'da'
          ? 'Indtast venligst en gyldig e-mail eller et telefonnummer.'
          : 'Please enter a valid email or phone number.'
      );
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

      toast.success(
        lang === 'da' ? 'Tak! Vi kontakter dig snarest.' : 'Thank you! We will contact you shortly.'
      );
      setCtaContactInfo('');
    } catch (error) {
      console.error('Error saving lead:', error);
      toast.error(
        lang === 'da' ? 'Der opstod en fejl. Prøv venligst igen.' : 'An error occurred. Please try again.'
      );
    } finally {
      setIsCtaSubmitting(false);
    }
  };

  return (
    <section
      aria-label={lang === 'da' ? 'Hurtig kontakt' : 'Need Help Today'}
      className="bg-nordic-navy text-white py-12 px-4 border-t border-nordic-gold/25"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold">
            {lang === 'da' ? 'Brug for hjælp i dag?' : 'Need Help Today?'}
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-white leading-tight">
            {lang === 'da'
              ? 'Få fast pris på 15 min. eller bliv ringet op.'
              : 'Get a Fixed Quote in 15 Min or Request a Callback.'}
          </h2>
          <p className="text-xs sm:text-sm text-white/75 font-light">
            {lang === 'da'
              ? 'Flydende dansk & engelsk koordinering · Direkte linje: +45 71 87 33 67'
              : 'Fluent English & Danish coordination · Direct line: +45 71 87 33 67'}
          </p>
        </div>

        <div className="lg:col-span-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <form onSubmit={handleLeadCapture} className="flex flex-1 gap-2">
            <Input
              type="text"
              required
              aria-label={lang === 'da' ? 'Telefon eller e-mail' : 'Phone or email'}
              placeholder={
                lang === 'da' ? 'Telefonnummer eller e-mail' : 'Phone number or email'
              }
              value={ctaContactInfo}
              onChange={(e) => setCtaContactInfo(e.target.value)}
              className="h-11 bg-white/10 border-white/25 text-white placeholder:text-white/50 rounded-none focus-visible:ring-nordic-gold text-sm flex-1"
            />
            <Button
              type="submit"
              disabled={isCtaSubmitting}
              className="h-11 px-5 bg-nordic-gold text-nordic-navy hover:bg-white rounded-none text-[10px] font-bold uppercase tracking-[0.2em] shrink-0"
            >
              {isCtaSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : lang === 'da' ? (
                'Ring mig op'
              ) : (
                'Call Me Back'
              )}
            </Button>
          </form>

          <div className="flex gap-2 shrink-0">
            <Link
              href="/#quote-intake"
              className="inline-flex items-center justify-center gap-1.5 h-11 px-5 bg-white text-nordic-navy hover:bg-nordic-gold transition-colors text-[10px] font-bold uppercase tracking-[0.2em]"
            >
              {lang === 'da' ? 'Upload Fotos' : 'Photo Quote'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="tel:+4571873367"
              aria-label="Call +45 71 87 33 67"
              className="inline-flex items-center justify-center h-11 w-11 border border-white/25 text-white hover:border-nordic-gold hover:text-nordic-gold transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
