'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  Shield,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { HomeInteractive } from '@/components/home-interactive';
import { useLanguage } from '@/components/language-provider';
import type { Language } from '@/lib/offers';
import { translations } from '@/lib/translations';

export function HomeView({ forcedLang }: { forcedLang?: Language }) {
  const { lang: contextLang } = useLanguage();
  const lang: Language = forcedLang ?? contextLang;
  const t = translations[lang];

  const luxuryServices = [
    {
      slug: 'ejendomspleje',
      image: '/images/ejendomspleje-new.jpg',
      data: t.services.items.propertyCare,
    },
    {
      slug: 'havepleje',
      image: '/images/park-havepleje-park.jpg',
      data: t.services.items.gardenPark,
    },
    {
      slug: 'flytning',
      image: '/images/moving.webp',
      data: t.services.items.moving,
    },
    {
      slug: 'ambassadeservice',
      image: '/images/ambassadeservice-new.jpg',
      data: t.services.items.diplomatic,
    },
  ];

  const triageSteps =
    lang === 'da'
      ? [
          {
            number: '01',
            icon: Camera,
            title: 'Upload 1–4 fotos',
            text: 'Vælg pakke eller aftale, tilføj dit postnummer (2100, 2900, 1000...) og upload fotos med en kort note på dansk eller engelsk.',
          },
          {
            number: '02',
            icon: ClipboardCheck,
            title: 'Fastpris-vurdering på 15 min.',
            text: 'Vi gennemgår omfang, materialer og tjekker automatisk om opgaven kræver autoriseret el/VVS — og godkender dit faste tilbud.',
          },
          {
            number: '03',
            icon: CheckCircle2,
            title: 'Én koordineret udførelse',
            text: 'Vores tosprogede kvalitetssikrede hold møder som aftalt med alle beslag og materialer — med klar faktura til privat, relocation eller B2B.',
          },
        ]
      : [
          {
            number: '01',
            icon: Camera,
            title: 'Upload 1–4 Photos',
            text: 'Pick your package or retainer, enter your postal code (2100, 2900, 1000...), and attach photos with a brief note in English or Danish.',
          },
          {
            number: '02',
            icon: ClipboardCheck,
            title: '15-Min Fixed-Price Scope',
            text: 'We break down tasks, hardware, and Danish autoriseret el/VVS compliance checks, then approve and send a clear fixed-price offer.',
          },
          {
            number: '03',
            icon: CheckCircle2,
            title: 'One Bilingual Visit or Retainer',
            text: 'Our vetted trade team arrives on time with hardware ready and delivers clean residential, relocation-agency, or B2B invoicing.',
          },
        ];

  const intentLinks =
    lang === 'da'
      ? [
          { href: '/da/handyman-koebenhavn', title: 'Handyman København (Indflytning & IKEA)' },
          { href: '/da/istandsaettelse-flyttesyn-koebenhavn', title: 'Istandsættelse & Flyttesyn København' },
          { href: '/da/ejendomsservice-erhverv-koebenhavn', title: 'Ejendomsservice Erhverv København' },
          { href: '/da/relocation-partnere', title: 'Relocation-partnere & HR (48–72t SLA)' },
          { href: '/da/depositum-tjek', title: 'Gratis Depositum-Tjek (60 sek.)' },
        ]
      : [
          { href: '/en/handyman-copenhagen', title: 'English-Speaking Handyman & IKEA Assembly' },
          { href: '/en/move-out-deposit-copenhagen', title: 'Move-Out Repairs & Flyttesyn Deposit Prep' },
          { href: '/en/office-maintenance-copenhagen', title: 'Office & Landlord Monthly Retainers' },
          { href: '/en/relocation-partners', title: 'Relocation Agencies & Corporate HR' },
          { href: '/en/deposit-check', title: 'Free Flyttesyn Deposit Risk Calculator' },
        ];

  const localAreas = [
    { href: '/areas/nordhavn-osterbro', label: '2150 Nordhavn & 2100 Østerbro' },
    { href: '/areas/frederiksberg-indre-by', label: '2000 Frederiksberg & 1000 Indre By' },
    { href: '/areas/hellerup-gentofte-lyngby', label: '2900 Hellerup, Gentofte & Lyngby' },
    { href: '/areas/valby-carlsberg-byen-vesterbro', label: '1799 Carlsberg Byen, Vesterbro & Valby' },
  ];

  const guideLinks = [
    {
      href: '/guides/copenhagen-rental-deposit-flyttesyn-checklist',
      label:
        lang === 'da'
          ? 'Flyttesyn Tjekliste: Sådan beskytter du dit depositum (Lejeloven)'
          : 'The Copenhagen Expat Guide to Getting Your Rental Deposit Back',
    },
    {
      href: '/guides/concrete-walls-ceiling-lamps-copenhagen',
      label:
        lang === 'da'
          ? 'Betonvægge & manglende loftlamper i københavnske lejligheder'
          : 'Concrete Walls & Missing Ceiling Lamps in Copenhagen Apartments',
    },
    {
      href: '/guides/handyman-vs-autoriseret-el-vvs-denmark',
      label:
        lang === 'da'
          ? 'Handyman vs. Autoriseret El & VVS i Danmark: Hvad kræver autorisation?'
          : 'Handyman vs. Autoriseret El & VVS in Denmark: Legal Rules',
    },
    {
      href: '/guides/servicefradrag-denmark-expats',
      label:
        lang === 'da'
          ? 'Servicefradrag 2026 (18.300 DKK) & SKAT-Opdelt Faktura for Tilflyttere'
          : '2026 Servicefradrag & Håndværkerfradrag Guide for Expats',
    },
    {
      href: '/dossier/sample',
      label:
        lang === 'da'
          ? 'Eksempel: Afleveringsdossier med Før/Efter-Fotos & SKAT Split'
          : 'Sample: Handover-Ready Photo Dossier & SKAT Split Invoice',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <HomeInteractive forcedLang={forcedLang} />

      {/* Trust & Compliance Banner */}
      <section className="bg-nordic-navy py-10 px-4 border-y border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-10 lg:justify-between items-center text-white/90 uppercase tracking-[0.25em] text-[10px] font-bold">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.pet}</span>
          </div>
          <div className="flex items-center gap-3">
            <Briefcase className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.vat}</span>
          </div>
          <div className="flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-nordic-gold" />
            <span>{t.banners.insurance}</span>
          </div>
        </div>
      </section>

      {/* Photo-to-Quote 3-Step Workflow */}
      <section id="process" className="py-24 px-4 bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[11px] uppercase tracking-[0.45em] text-nordic-gold font-bold mb-4">
              {lang === 'da' ? 'Sådan fungerer det' : 'Photo-to-Quote Workflow'}
            </h2>
            <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy leading-tight">
              {lang === 'da'
                ? 'Fra fotos til fastpristilbud på 15 minutter'
                : 'From Photos to Fixed-Price Quote in 15 Minutes'}
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {triageSteps.map((item) => (
              <div
                key={item.number}
                className="bg-white p-8 border border-slate-200 shadow-sm relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <item.icon className="w-7 h-7 text-nordic-gold" />
                  <span className="font-serif text-3xl text-nordic-navy/15 italic">
                    {item.number}
                  </span>
                </div>
                <h4 className="font-serif text-2xl text-nordic-navy mb-3">{item.title}</h4>
                <p className="text-sm text-slate-600 font-light leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Search Intent Hubs, Local Areas & Expat Guides */}
      <section className="py-24 px-4 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-10">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.35em] text-nordic-gold font-bold mb-4">
              {lang === 'da' ? 'Populære Ydelser' : 'Dedicated Service Pages'}
            </h2>
            <div className="space-y-3">
              {intentLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border border-slate-200 p-4 text-sm font-semibold text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  <span>{item.title}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] uppercase tracking-[0.35em] text-nordic-gold font-bold mb-4 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" />
              {lang === 'da' ? 'Lokale Bydelsguider' : 'Copenhagen Local Hubs'}
            </h2>
            <div className="space-y-3">
              {localAreas.map((area) => (
                <Link
                  key={area.href}
                  href={area.href}
                  className="flex items-center justify-between border border-slate-200 p-4 text-sm font-semibold text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  <span>{area.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[11px] uppercase tracking-[0.35em] text-nordic-gold font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5" />
              {lang === 'da' ? 'Guides til Tilflyttere & Lejere' : 'Practical Copenhagen Guides'}
            </h2>
            <div className="space-y-3">
              {guideLinks.map((guide) => (
                <Link
                  key={guide.href}
                  href={guide.href}
                  className="flex items-center justify-between border border-slate-200 p-4 text-sm font-semibold text-nordic-navy hover:border-nordic-gold hover:text-nordic-gold transition-colors"
                >
                  <span>{guide.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialist Craft Pillars */}
      <section id="services" className="py-28 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-[0.4em] text-nordic-gold font-bold mb-4">
                {t.services.title}
              </h2>
              <h3 className="font-serif text-4xl md:text-5xl text-nordic-navy">
                {t.services.subtitle}
              </h3>
            </div>
            <Link
              href="/services"
              className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-navy border-b border-nordic-gold/40 pb-2 hover:border-nordic-gold transition-all duration-500"
            >
              {t.services.viewAll}
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {luxuryServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative block overflow-hidden bg-slate-950 aspect-[3/4] shadow-2xl"
              >
                <Image
                  src={service.image}
                  alt={service.data.name}
                  fill
                  className="object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[1500ms] ease-out opacity-70 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nordic-navy via-nordic-navy/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-1000" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-1000 ease-out">
                  <div className="w-10 h-px bg-nordic-gold mb-6 group-hover:w-20 transition-all duration-1000" />
                  <h4 className="font-playfair text-2xl text-white mb-4 leading-tight">
                    {service.data.name}
                  </h4>
                  <p className="text-white/0 group-hover:text-white/90 font-inter font-light leading-relaxed text-xs tracking-wide transition-all duration-1000 delay-100 max-h-0 group-hover:max-h-32 overflow-hidden">
                    {service.data.text}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Expats, Relocation Teams & Offices Choose Us */}
      <section className="py-28 px-4 bg-[#fcfcfc] relative overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-20">
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-6">
              {t.values.title}
            </h2>
            <h3 className="font-playfair text-4xl md:text-6xl text-nordic-navy max-w-4xl leading-tight">
              {t.values.subtitle}
            </h3>
          </div>

          <div className="grid lg:grid-cols-3 gap-16">
            <div className="group">
              <div className="mb-8 relative">
                <Shield className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.discretion.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.discretion.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-8 relative">
                <Sparkles className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.quality.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.quality.text}
              </p>
            </div>

            <div className="group">
              <div className="mb-8 relative">
                <UserCheck className="w-10 h-10 text-nordic-gold/50 group-hover:text-nordic-gold transition-colors" />
              </div>
              <h4 className="font-playfair text-3xl text-nordic-navy mb-4">
                {t.values.contact.title}
              </h4>
              <p className="font-inter text-slate-500 leading-relaxed font-light text-base">
                {t.values.contact.text}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
