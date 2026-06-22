'use client';

import dynamic from 'next/dynamic';
import { useLanguage } from '@/components/language-provider';

const LeafletMapInner = dynamic(() => import('./leaflet-map-inner'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-slate-900 animate-pulse flex items-center justify-center">
    <span className="text-[10px] uppercase tracking-[0.4em] text-nordic-gold font-bold">Loading Map...</span>
  </div>
});

export function ServiceMap() {
  const { t } = useLanguage();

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
           <LeafletMapInner />
        </div>
      </div>
    </section>
  );
}
