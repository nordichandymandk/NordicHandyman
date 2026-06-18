'use client';

import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { MapPin } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

const locations = [
  { name: 'Hellerup', x: 75, y: 65, description: { da: 'Eksklusiv Ejendomspleje', en: 'Exclusive Estate Management' } },
  { name: 'Strandvejen', x: 78, y: 55, description: { da: 'Luksus Concierge', en: 'Luxury Concierge' } },
  { name: 'Charlottenlund', x: 72, y: 58, description: { da: 'Diplomatisk Service', en: 'Diplomatic Service' } },
  { name: 'Klampenborg', x: 80, y: 45, description: { da: 'Herskabstilsyn', en: 'Manor Oversight' } },
  { name: 'Vedbæk', x: 82, y: 30, description: { da: 'Premium Vedligehold', en: 'Premium Maintenance' } },
  { name: 'Rungsted', x: 84, y: 20, description: { da: 'Have & Parkpleje', en: 'Garden & Park Care' } },
  { name: 'Nordhavn', x: 74, y: 75, description: { da: 'Moderne Penthouse Care', en: 'Modern Penthouse Care' } },
  { name: 'København K', x: 68, y: 85, description: { da: 'Historisk Bevaring', en: 'Historic Preservation' } },
];

export function ServiceMap() {
  const { lang } = useLanguage();

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-6">
            {lang === 'da' ? 'Vores Område' : 'Our Territory'}
          </h2>
          <h3 className="font-playfair text-4xl md:text-6xl text-nordic-navy mb-8">
            {lang === 'da' ? 'Eksklusive Adresser Vi Varetager' : 'Exclusive Addresses We Service'}
          </h3>
          <p className="font-inter text-slate-500 max-w-2xl mx-auto font-light text-lg">
            {lang === 'da'
              ? 'Vi opererer primært langs den nordsjællandske guldkyst og i Københavns mest eftertragtede kvarterer.'
              : 'We operate primarily along the North Zealand "Gold Coast" and in Copenhagen\'s most coveted neighborhoods.'}
          </p>
        </div>

        <div className="relative aspect-[4/3] md:aspect-[16/9] w-full max-w-5xl mx-auto bg-slate-50 border border-slate-100 shadow-inner overflow-hidden">
          {/* Abstract stylized map background (SVG) */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            preserveAspectRatio="none"
          >
            {/* Stylized coastline */}
            <path
              d="M 60,100 Q 65,80 70,70 T 75,50 T 80,30 T 85,0"
              fill="none"
              stroke="#1B4B82"
              strokeWidth="0.5"
            />
            {/* Water ripples */}
            <path d="M 80,10 Q 85,15 90,10" fill="none" stroke="#1B4B82" strokeWidth="0.1" />
            <path d="M 85,40 Q 90,45 95,40" fill="none" stroke="#1B4B82" strokeWidth="0.1" />
            <path d="M 75,70 Q 80,75 85,70" fill="none" stroke="#1B4B82" strokeWidth="0.1" />
          </svg>

          <TooltipProvider>
            {locations.map((loc) => (
              <div
                key={loc.name}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 hover:z-30"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              >
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button className="group relative">
                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-nordic-gold/40 animate-ping" />
                      <div className="relative bg-white border-2 border-nordic-gold p-2 rounded-full shadow-lg group-hover:scale-125 transition-transform duration-300">
                        <MapPin className="w-4 h-4 text-nordic-navy" />
                      </div>
                      <span className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-widest text-nordic-navy opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {loc.name}
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-nordic-navy text-white border-none rounded-none px-4 py-2">
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-1">{loc.name}</p>
                    <p className="text-xs font-light opacity-80">{loc.description[lang]}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
            ))}
          </TooltipProvider>

          {/* Map Legend */}
          <div className="absolute bottom-8 right-8 bg-white/80 backdrop-blur-md p-6 border border-slate-100 hidden sm:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-nordic-gold" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy">Aktiv Servicezone</span>
            </div>
            <p className="text-[9px] text-slate-500 uppercase tracking-widest leading-relaxed">
              Dækker hele kyststrækningen<br />fra København til Rungsted
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
