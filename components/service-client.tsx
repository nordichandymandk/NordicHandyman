'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';
import { getServiceKey } from '@/lib/service-utils';
import {
  ChevronLeft, Shield, Sparkles, UserCheck, Globe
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

  const service = (serviceKey ? (t.services.items as any)[serviceKey] : {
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
        <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <Image
            src={currentImage}
            alt={service.name}
            fill
            className="object-cover"
            priority
          />
          <div className="relative z-20 text-center text-white px-4">
            <Link href="/#services" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-6 text-white/80 hover:text-white transition-colors">
              <ChevronLeft className="w-4 h-4" />
              {lang === 'da' ? 'Tilbage til services' : 'Back to services'}
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">{service.name}</h1>
            <div className="w-24 h-1 bg-nordic-gold mx-auto" />
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-xs uppercase tracking-[0.3em] text-nordic-gold font-bold mb-6">
                {lang === 'da' ? 'Ekspertise & Kvalitet' : 'Expertise & Quality'}
              </h2>
              <h3 className="text-4xl font-bold text-nordic-navy mb-8 leading-tight">
                {lang === 'da' ? 'Skræddersyede løsninger til dine behov.' : 'Bespoke solutions tailored to your needs.'}
              </h3>
              <p className="text-xl text-slate-600 font-light leading-relaxed mb-10">
                {service.text} {lang === 'da'
                  ? 'Vi forstår værdien af din ejendom og tilbyder diskret, professionel vedligeholdelse, der lever op til de højeste standarder.'
                  : 'We understand the value of your property and offer discreet, professional maintenance that lives up to the highest standards.'}
              </p>

              <div className="space-y-6">
                {[
                  { icon: Shield, title: t.values.discretion.title },
                  { icon: Sparkles, title: t.values.quality.title },
                  { icon: UserCheck, title: t.values.contact.title }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-nordic-navy/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-nordic-gold" />
                    </div>
                    <span className="font-bold text-nordic-navy uppercase tracking-widest text-sm">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-nordic-navy p-12 lg:p-20 text-white">
              <h4 className="text-2xl font-bold mb-8">
                {lang === 'da' ? 'Privat Konsultation' : 'Private Consultation'}
              </h4>
              <p className="text-white/70 mb-10 font-light leading-relaxed">
                {lang === 'da'
                  ? 'Kontakt vores concierge for en fortrolig samtale om hvordan vi bedst kan varetage din ejendom eller flåde.'
                  : 'Contact our concierge for a confidential conversation about how we can best manage your property or fleet.'}
              </p>
              <div className="space-y-4">
                <Link href={`/kontakt?service=${slug}`} className="block">
                  <Button className="w-full h-16 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none uppercase tracking-widest text-xs font-bold transition-all">
                    {t.nav.requestConsultation}
                  </Button>
                </Link>
                <a href="tel:+4571873367" className="block text-center py-4 text-white font-bold border border-white/10 hover:border-nordic-gold transition-all uppercase tracking-widest text-xs">
                  {t.ctaSection.call}
                </a>
              </div>

              <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-2 gap-8">
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest font-bold text-nordic-gold mb-2">{t.banners.pet}</h5>
                  <p className="text-xs text-slate-400 font-light italic">PET-cleared personnel</p>
                </div>
                <div>
                  <h5 className="text-[10px] uppercase tracking-widest font-bold text-nordic-gold mb-2">{t.banners.vat}</h5>
                  <p className="text-xs text-slate-400 font-light italic">VAT-exempt billing</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sub-services Grid (Inspiration from WP Moving) */}
        {service.subServices && (
          <section className="pb-24 px-4 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-xs uppercase tracking-[0.3em] text-nordic-gold font-bold mb-4">
                  {lang === 'da' ? 'Vores Specialer' : 'Our Specialties'}
                </h2>
                <h3 className="text-3xl md:text-5xl font-bold text-nordic-navy">
                  {lang === 'da' ? 'Omfattende Løsninger' : 'Comprehensive Solutions'}
                </h3>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
                {service.subServices.map((sub, i) => (
                  <div key={i} className="group relative bg-white overflow-hidden aspect-square flex flex-col justify-end p-8 transition-all duration-500">
                    <Image
                      src={sub.image}
                      alt={sub.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-20 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy via-nordic-navy/20 to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-500" />

                    <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h4 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">{sub.title}</h4>
                      <p className="text-sm text-white/0 group-hover:text-white/90 transition-all duration-500 leading-relaxed max-h-0 group-hover:max-h-32 overflow-hidden">
                        {sub.description}
                      </p>
                      <div className="w-10 h-[2px] bg-nordic-gold mt-4 group-hover:w-full transition-all duration-700" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-24 bg-nordic-navy text-white text-center px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">{t.ctaSection.title}</h2>
            <p className="text-xl text-white/70 font-light mb-12">{t.ctaSection.subtitle}</p>
            <Link href={`/kontakt?service=${slug}`}>
              <Button size="lg" className="bg-nordic-gold text-white hover:bg-nordic-navy hover:text-white rounded-none uppercase tracking-widest px-12 py-8 transition-all">
                {t.nav.requestConsultation}
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white text-nordic-navy py-24 px-4 border-t border-slate-100">
        <div className="max-w-7xl mx-auto text-center">
          <Image
            src="/images/Nordic Handyman Logo.png"
            alt="Nordic Handyman"
            width={200}
            height={45}
            className="mx-auto mb-12"
          />
          <p className="text-slate-400 text-xs uppercase tracking-[0.3em] mb-4">
            © 2026 Nordic Handyman. {t.footer.rights}
          </p>
          <p className="text-slate-400 text-xs uppercase tracking-[0.3em]">
            Hellerup • Strandvejen • København
          </p>
        </div>
      </footer>
    </div>
  );
}
