'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Shield, Star, MapPin, Wrench,
  ChevronRight, Facebook, Linkedin, Instagram,
  CircleCheck as CheckCircle2, Calculator,
  Hammer, Paintbrush, Droplets, Shovel, Truck, LayoutPanelTop,
  Sparkles, House, Eraser, Move
} from 'lucide-react';

const carouselData = [
  { img: '/images/Brick layer.jpg', slug: 'murer' },
  { img: '/images/Carpenter.jpg', slug: 'toemrer' },
  { img: '/images/Cleaner.jpg', slug: 'rengoering' },
  { img: '/images/Electrician.jpg', slug: 'elektriker' },
  { img: '/images/Gardner.jpg', slug: 'havearbejde' },
  { img: '/images/Painter.jpg', slug: 'maler' },
  { img: '/images/Plastering.jpg', slug: 'pudsearbejde' },
  { img: '/images/VVS.jpg', slug: 'vvs' },
  { img: '/images/Window cleaner.jpg', slug: 'vinduespudser' },
  { img: '/images/funiture assemby.jpg', slug: 'moebelsamling' },
  { img: '/images/movers.jpg', slug: 'flyttehjaelp' },
];

const col1Data = [...carouselData.slice(0, 6), ...carouselData.slice(0, 6)];
const col2Data = [...carouselData.slice(4, 10), ...carouselData.slice(4, 10)];
const col3Data = [...carouselData.slice(7), ...carouselData.slice(0, 3), ...carouselData.slice(7), ...carouselData.slice(0, 3)];

const services = [
  { name: 'Murer', slug: 'murer', image: '/images/Brick layer.jpg', icon: LayoutPanelTop },
  { name: 'Tømrer', slug: 'toemrer', image: '/images/Carpenter.jpg', icon: Hammer },
  { name: 'Rengøring', slug: 'rengoering', image: '/images/Cleaner.jpg', icon: Sparkles },
  { name: 'Elektriker', slug: 'elektriker', image: '/images/Electrician.jpg', icon: Wrench },
  { name: 'Havearbejde', slug: 'havearbejde', image: '/images/Gardner.jpg', icon: Shovel },
  { name: 'Maler', slug: 'maler', image: '/images/Painter.jpg', icon: Paintbrush },
  { name: 'VVS', slug: 'vvs', image: '/images/VVS.jpg', icon: Droplets },
  { name: 'Flyttehjælp', slug: 'flyttehjaelp', image: '/images/movers.jpg', icon: Truck },
  { name: 'Pudsearbejde', slug: 'pudsearbejde', image: '/images/Plastering.jpg', icon: Eraser },
  { name: 'Vinduespudser', slug: 'vinduespudser', image: '/images/Window cleaner.jpg', icon: Sparkles },
  { name: 'Møbelsamling', slug: 'moebelsamling', image: '/images/funiture assemby.jpg', icon: Wrench },
];

export default function Home() {
  const [postalCode, setPostalCode] = useState('');

  return (
    <div className="min-h-screen bg-nordic-gray">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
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
              <div className="hidden lg:flex items-center gap-8">
                <Link href="#services" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue transition-colors">Tjenester</Link>
                <Link href="/om-os" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue transition-colors">Om os</Link>
                <Link href="/priser" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue transition-colors">Priser</Link>
                <Link href="/kontakt" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue transition-colors">Kontakt</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="hidden sm:block text-sm font-semibold text-nordic-navy hover:text-nordic-blue">
                Log ind
              </Link>
              <Link href="/book">
                <Button size="lg" className="bg-nordic-navy text-white hover:bg-nordic-blue transition-all px-8 rounded-full">
                  Book nu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#E9F1F8]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="z-10">
              <div className="inline-flex items-center gap-2 bg-nordic-blue/10 text-nordic-blue rounded-full px-4 py-2 mb-8">
                <House className="w-4 h-4" />
                <span className="text-sm font-bold uppercase tracking-wider">Vedligeholdelse af dit hjem, året rundt</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-nordic-navy leading-[1.1] mb-8">
                Danmark's #1<br/>
                <span className="text-nordic-blue font-black">Abonnementsløsning</span><br/>
                til hjemmepleje
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
                Forkæl dit hjem og din pung! Få rutinemæssig vedligeholdelse med fokus på inspektioner, reparationer og forebyggende pleje. Undgå dyre reparationer, og få eksklusive rabatter på større opgaver.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Indtast postnummer"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="pl-12 h-14 bg-white border-slate-200 text-lg shadow-sm rounded-xl"
                  />
                </div>
                <Button size="lg" className="h-14 px-10 bg-nordic-navy text-white hover:bg-nordic-blue text-lg font-bold rounded-xl transition-all hover:scale-105">
                  Find en Pro
                </Button>
              </div>

              <div className="mt-10 flex flex-wrap gap-6">
                <div className="flex items-center gap-2 text-nordic-navy font-medium">
                  <CheckCircle2 className="w-5 h-5 text-nordic-blue" />
                  <span>Certificerede fagfolk</span>
                </div>
                <div className="flex items-center gap-2 text-nordic-navy font-medium">
                  <CheckCircle2 className="w-5 h-5 text-nordic-blue" />
                  <span>Fast lav pris</span>
                </div>
                <div className="flex items-center gap-2 text-nordic-navy font-medium">
                  <CheckCircle2 className="w-5 h-5 text-nordic-blue" />
                  <span>Ingen binding</span>
                </div>
              </div>
            </div>

            <div className="relative h-[700px] hidden lg:flex gap-4 overflow-hidden rounded-3xl">
              {/* Column 1: Down */}
              <div className="flex-1 space-y-4 animate-scroll-down py-4">
                {col1Data.map((item, i) => (
                  <Link key={`col1-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full rounded-2xl overflow-hidden shadow-lg group">
                    <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </Link>
                ))}
              </div>
              {/* Column 2: Up */}
              <div className="flex-1 space-y-4 animate-scroll-up py-4 mt-[-200px]">
                {col2Data.map((item, i) => (
                  <Link key={`col2-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full rounded-2xl overflow-hidden shadow-lg border-4 border-white group">
                    <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </Link>
                ))}
              </div>
              {/* Column 3: Down */}
              <div className="flex-1 space-y-4 animate-scroll-down py-4">
                {col3Data.map((item, i) => (
                  <Link key={`col3-${i}`} href={`/services/${item.slug}`} className="block relative h-64 w-full rounded-2xl overflow-hidden shadow-lg group">
                    <Image src={item.img} alt="Service" fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                  </Link>
                ))}
              </div>

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#E9F1F8] via-transparent to-[#E9F1F8] pointer-events-none z-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-nordic-navy mb-4">Vores Tjenester</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Vi tilbyder et bredt udvalg af professionelle services til dit hjem, udført af erfarne håndværkere.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="group">
                <div className="relative h-40 mb-4 rounded-2xl overflow-hidden shadow-md">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-nordic-navy/20 group-hover:bg-nordic-navy/10 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-nordic-navy text-center group-hover:text-nordic-blue transition-colors">
                  {service.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 px-4 bg-nordic-navy text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">
                Hvorfor vælge Nordic Handyman?
              </h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">100% Tryghed</h4>
                    <p className="text-white/70">Alle vores håndværkere er baggrundstjekket og forsikret. Vi garanterer høj kvalitet i alt vores arbejde.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Calculator className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Gennemsigtige priser</h4>
                    <p className="text-white/70">Ingen skjulte gebyrer eller ubehagelige overraskelser. Du kender prisen før vi starter.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Hurtig Service</h4>
                    <p className="text-white/70">Vi forstår at din tid er vigtig. Derfor er vi altid punktlige og effektive.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[4rem] overflow-hidden border-8 border-white/10">
                <Image
                  src="/images/Nordic Handyman.jpg"
                  alt="Nordic Handyman at work"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-nordic-blue">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Klar til at få hjælp?</h2>
          <p className="text-xl mb-12 text-white/80">
            Tilmeld dig i dag og oplev forskellen med en professionel abonnementsløsning.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/book">
              <Button size="lg" className="bg-white text-nordic-navy hover:bg-nordic-gray text-xl px-12 py-8 font-bold rounded-2xl shadow-xl transition-all hover:scale-105">
                Book din første opgave
              </Button>
            </Link>
            <Link href="/kontakt">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-nordic-blue text-xl px-12 py-8 font-bold rounded-2xl transition-all">
                Kontakt os
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-nordic-navy text-white py-20 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={200}
                height={45}
                className="mb-8 brightness-0 invert"
              />
              <p className="text-white/60 text-lg max-w-md mb-8">
                Din foretrukne partner til vedligeholdelse af hjemmet i hele Danmark. Vi kombinerer traditionelt håndværk med moderne bekvemmelighed.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-nordic-blue transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-nordic-blue transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-nordic-blue transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6">Tjenester</h4>
              <ul className="space-y-4 text-white/60">
                {services.slice(0, 5).map(s => (
                  <li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white transition-colors">{s.name}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-xl mb-6">Virksomhed</h4>
              <ul className="space-y-4 text-white/60">
                <li><Link href="/om-os" className="hover:text-white transition-colors">Om os</Link></li>
                <li><Link href="/priser" className="hover:text-white transition-colors">Priser</Link></li>
                <li><Link href="/handelsbetingelser" className="hover:text-white transition-colors">Handelsbetingelser</Link></li>
                <li><Link href="/privatlivspolitik" className="hover:text-white transition-colors">Privatlivspolitik</Link></li>
                <li><Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm font-medium">
            <p>© 2024 Nordic Handyman ApS. CVR: 12345678</p>
            <p>Designet med ❤️ til danske hjem</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
