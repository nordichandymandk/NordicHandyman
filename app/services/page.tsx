'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { LayoutPanelTop, Hammer, Sparkles, Wrench, Shovel, Paintbrush, Droplets, Truck, Eraser, House, MapPin, Search } from 'lucide-react';

const services = [
  { name: 'Murer', slug: 'murer', image: '/images/Brick layer.jpg', icon: LayoutPanelTop, desc: 'Professionelt murerarbejde.' },
  { name: 'Tømrer', slug: 'toemrer', image: '/images/Carpenter.jpg', icon: Hammer, desc: 'Alt inden for tømrerarbejde.' },
  { name: 'Rengøring', slug: 'rengoering', image: '/images/Cleaner.jpg', icon: Sparkles, desc: 'Grundig og effektiv rengøring.' },
  { name: 'Elektriker', slug: 'elektriker', image: '/images/Electrician.jpg', icon: Wrench, desc: 'Sikker el-installation.' },
  { name: 'Havearbejde', slug: 'havearbejde', image: '/images/Gardner.jpg', icon: Shovel, desc: 'Vedligeholdelse af din have.' },
  { name: 'Maler', slug: 'maler', image: '/images/Painter.jpg', icon: Paintbrush, desc: 'Kvalitetsbevidst malerarbejde.' },
  { name: 'VVS', slug: 'vvs', image: '/images/VVS.jpg', icon: Droplets, desc: 'Autoriseret VVS-service.' },
  { name: 'Flyttehjælp', slug: 'flyttehjaelp', image: '/images/movers.jpg', icon: Truck, desc: 'Sikker og effektiv flyttehjælp.' },
  { name: 'Pudsearbejde', slug: 'pudsearbejde', image: '/images/Plastering.jpg', icon: Eraser, desc: 'Perfekt finish på dine vægge.' },
  { name: 'Vinduespudser', slug: 'vinduespudser', image: '/images/Window cleaner.jpg', icon: Sparkles, desc: 'Krystalklare ruder hver gang.' },
  { name: 'Møbelsamling', slug: 'moebelsamling', image: '/images/funiture assemby.jpg', icon: Wrench, desc: 'Vi samler dine nye møbler.' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-nordic-gray">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/Nordic Handyman Logo.png"
              alt="Nordic Handyman"
              width={200}
              height={45}
              className="h-10 w-auto"
            />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue">Forside</Link>
            <Link href="/om-os" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue">Om os</Link>
            <Link href="/kontakt" className="text-sm font-semibold text-nordic-navy hover:text-nordic-blue">Kontakt</Link>
          </div>
          <Link href="/book">
            <Button size="sm" className="bg-nordic-navy text-white rounded-full px-6">Book nu</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4 bg-[#E9F1F8]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-nordic-blue/10 text-nordic-blue rounded-full px-4 py-2 mb-6">
            <House className="w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-wider">Vores Tjenester</span>
          </div>
          <h1 className="text-5xl font-black text-nordic-navy mb-6">Alt til dit hjem</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Vi tilbyder et komplet udvalg af håndværkerservices til dit hjem. Professionelt udført og altid til tiden.
          </p>

          <div className="max-w-xl mx-auto relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Indtast postnummer for at se tilgængelighed"
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 shadow-lg focus:ring-2 focus:ring-nordic-blue"
            />
            <Button className="absolute right-2 top-2 bg-nordic-navy hover:bg-nordic-blue text-white rounded-xl">
              Tjek nu
            </Button>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`} className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
              <div className="relative h-64">
                <Image src={service.image} alt={service.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-nordic-navy/20 group-hover:bg-nordic-navy/0 transition-colors" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-nordic-gray flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-nordic-blue" />
                  </div>
                  <h3 className="text-2xl font-bold text-nordic-navy">{service.name}</h3>
                </div>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <div className="flex items-center text-nordic-blue font-bold">
                  Læs mere & book
                  <Search className="w-4 h-4 ml-2" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="bg-nordic-navy text-white py-12 px-4 text-center">
        <p className="text-white/40">© 2024 Nordic Handyman ApS</p>
      </footer>
    </div>
  );
}
