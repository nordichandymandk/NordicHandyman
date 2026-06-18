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
  { name: 'Rungsted', x: 84, y: 15, description: { da: 'Herskabstilsyn', en: 'Manor Oversight' } },
  { name: 'Vedbæk', x: 82, y: 25, description: { da: 'Premium Vedligehold', en: 'Premium Maintenance' } },
  { name: 'Klampenborg', x: 80, y: 40, description: { da: 'Have & Parkpleje', en: 'Garden & Park Care' } },
  { name: 'Strandvejen', x: 78, y: 50, description: { da: 'Luksus Concierge', en: 'Luxury Concierge' } },
  { name: 'Charlottenlund', x: 74, y: 55, description: { da: 'Diplomatisk Service', en: 'Diplomatic Service' } },
  { name: 'Hellerup', x: 72, y: 62, description: { da: 'Eksklusiv Ejendomspleje', en: 'Exclusive Estate Management' } },
  { name: 'Nordhavn', x: 70, y: 70, description: { da: 'Moderne Penthouse Care', en: 'Modern Penthouse Care' } },
  { name: 'Østerbro', x: 65, y: 75, description: { da: 'Ambassade Vedligehold', en: 'Embassy Maintenance' } },
  { name: 'København K', x: 60, y: 82, description: { da: 'Historisk Bevaring', en: 'Historic Preservation' } },
  { name: 'Frederiksberg C', x: 50, y: 85, description: { da: 'Privat Villa Service', en: 'Private Villa Service' } },
];

export function ServiceMap() {
  const { lang, t } = useLanguage();

  return (
    <section className="py-48 bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('/images/pattern.png')] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-[10px] uppercase tracking-[0.6em] text-nordic-gold font-bold mb-8">
            {t.serviceMap.title}
          </h2>
          <h3 className="font-playfair text-4xl md:text-7xl text-white mb-10 leading-tight">
            {t.serviceMap.subtitle}
          </h3>
          <p className="font-inter text-slate-400 max-w-3xl mx-auto font-light text-xl tracking-wide leading-relaxed">
            {t.serviceMap.description}
          </p>
        </div>

        <div className="relative aspect-[4/3] md:aspect-[21/9] w-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden group">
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
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 hover:z-30"
                style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              >
                <Tooltip delayDuration={0}>
                  <TooltipTrigger asChild>
                    <button className="group/pin relative">
                      {/* Pulse effect */}
                      <div className="absolute inset-0 rounded-full bg-nordic-gold/30 animate-ping scale-150" />
                      <div className="relative bg-nordic-navy border border-nordic-gold/50 p-2 rounded-full shadow-[0_0_15px_rgba(197,160,89,0.3)] group-hover/pin:scale-125 group-hover/pin:border-nordic-gold transition-all duration-500">
                        <MapPin className="w-3 h-3 text-nordic-gold" />
                      </div>
                      <span className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.2em] text-nordic-gold opacity-0 group-hover/pin:opacity-100 transition-all duration-500 transform translate-y-2 group-hover/pin:translate-y-0">
                        {loc.name}
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="bg-white text-nordic-navy border-none rounded-none p-6 shadow-2xl min-w-[200px]">
                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy">{loc.name}</span>
                        <div className="bg-nordic-gold/10 px-2 py-1">
                          <span className="text-[8px] font-bold text-nordic-gold uppercase tracking-tighter">{t.serviceMap.badge}</span>
                        </div>
                      </div>
                      <p className="text-xs font-light text-slate-500 leading-relaxed italic">{loc.description[lang as keyof typeof loc.description]}</p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </div>
            ))}
          </TooltipProvider>

          {/* Map Legend */}
          <div className="absolute bottom-8 right-8 bg-white/80 backdrop-blur-md p-6 border border-slate-100 hidden sm:block">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-nordic-gold" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy">{t.serviceMap.legendTitle}</span>
            </div>
            <p className="text-[9px] text-slate-500 uppercase tracking-widest leading-relaxed whitespace-pre-line">
              {t.serviceMap.legendText}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
