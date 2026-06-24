'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin, Globe, Loader2, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import Link from 'next/link';
import Image from 'next/image';

export default function Kontakt() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    service: ''
  });

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('leads')
        .insert([{
          contact_info: `${formData.name} <${formData.email}>`,
          message: formData.message,
          source: 'contact_page',
          language: lang,
          service: formData.service
        }]);

      if (error) throw error;

      toast.success(lang === 'da' ? 'Besked sendt! Vi kontakter dig snarest.' : 'Message sent! We will contact you shortly.');
      setFormData({ name: '', email: '', message: '', service: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error(lang === 'da' ? 'Der opstod en fejl. Prøv venligst igen.' : 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="pt-48 pb-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-24 items-start">
            <div>
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-nordic-gold font-bold mb-8">
                {lang === 'da' ? 'Konsultation' : 'Consultation'}
              </h2>
              <h1 className="font-serif text-5xl md:text-6xl text-nordic-navy mb-10 leading-tight">
                {t.contact.title}
              </h1>
              <p className="text-xl text-slate-500 font-light leading-relaxed mb-16 max-w-lg">
                {t.contact.subtitle}
              </p>

              <div className="space-y-12">
                <div className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-none border border-nordic-gold/20 flex items-center justify-center shrink-0 group-hover:bg-nordic-gold group-hover:border-nordic-gold transition-all duration-500">
                    <Phone className="w-6 h-6 text-nordic-gold group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest mb-2">{t.contact.phone}</h4>
                    <a href="tel:+4571873367" className="text-2xl font-serif text-nordic-navy hover:text-nordic-gold transition-colors">+45 71 87 33 67</a>
                  </div>
                </div>

                <div className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-none border border-nordic-gold/20 flex items-center justify-center shrink-0 group-hover:bg-nordic-gold group-hover:border-nordic-gold transition-all duration-500">
                    <Mail className="w-6 h-6 text-nordic-gold group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest mb-2">{t.contact.email}</h4>
                    <a href="mailto:nordichandymandk@gmail.com" className="text-2xl font-serif text-nordic-navy hover:text-nordic-gold transition-colors">nordichandymandk@gmail.com</a>
                  </div>
                </div>

                <div className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-none border border-nordic-gold/20 flex items-center justify-center shrink-0 group-hover:bg-nordic-gold group-hover:border-nordic-gold transition-all duration-500">
                    <MapPin className="w-6 h-6 text-nordic-gold group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest mb-2">{t.contact.visit}</h4>
                    <p className="text-2xl font-serif text-nordic-navy">Strandvejen 100, 2900 Hellerup</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-12 md:p-16 shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] pointer-events-none p-4">
                <Image src="/images/Nordic Logo.png" alt="Logo Watermark" width={100} height={100} className="object-contain" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest">{t.contact.form.name}</label>
                    <Input
                      required
                      placeholder={t.contact.form.namePlaceholder}
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="rounded-none h-16 border-slate-200 focus:border-nordic-gold transition-colors bg-slate-50/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest">E-mail</label>
                    <Input
                      required
                      type="email"
                      placeholder={t.contact.form.emailPlaceholder}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="rounded-none h-16 border-slate-200 focus:border-nordic-gold transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest">
                    {t.contact.form.serviceLabel}
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full h-16 px-4 rounded-none border border-slate-200 focus:border-nordic-gold focus:outline-none transition-colors bg-slate-50/50 text-sm font-light appearance-none"
                  >
                    <option value="">{t.contact.form.servicePlaceholder}</option>
                    <option value="ejendomspleje">{t.services.items.propertyCare.name}</option>
                    <option value="havepleje">{t.services.items.gardenPark.name}</option>
                    <option value="flytning">{t.services.items.moving.name}</option>
                    <option value="ambassadeservice">{t.services.items.diplomatic.name}</option>
                    <option value="other">{t.contact.form.other}</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-nordic-navy uppercase tracking-widest">{t.contact.form.message}</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full min-h-[200px] p-6 rounded-none border border-slate-200 focus:border-nordic-gold focus:outline-none transition-colors bg-slate-50/50 text-sm font-light leading-relaxed"
                    placeholder={t.contact.form.messagePlaceholder}
                  ></textarea>
                </div>
                <Button
                  disabled={isSubmitting}
                  className="w-full h-20 bg-nordic-navy text-white text-[10px] font-bold uppercase tracking-[0.3em] rounded-none hover:bg-nordic-gold transition-all duration-500 shadow-xl disabled:opacity-70"
                >
                  {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : t.contact.form.send}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
