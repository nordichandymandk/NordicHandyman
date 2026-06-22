'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useLanguage } from '@/components/language-provider';

// Fix for Leaflet marker icons in Next.js
const fixLeafletIcon = () => {
  // @ts-ignore
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
};

const locations = [
  { name: 'Rungsted', coords: [55.8841, 12.5471], description: { da: 'Herskabstilsyn', en: 'Manor Oversight' } },
  { name: 'Vedbæk', coords: [55.8519, 12.5649], description: { da: 'Premium Vedligehold', en: 'Premium Maintenance' } },
  { name: 'Klampenborg', coords: [55.7749, 12.5886], description: { da: 'Have & Parkpleje', en: 'Garden & Park Care' } },
  { name: 'Strandvejen', coords: [55.8200, 12.5700], description: { da: 'Luksus Concierge', en: 'Luxury Concierge' } },
  { name: 'Charlottenlund', coords: [55.7523, 12.5816], description: { da: 'Diplomatisk Service', en: 'Diplomatic Service' } },
  { name: 'Hellerup', coords: [55.7337, 12.5786], description: { da: 'Eksklusiv Ejendomspleje', en: 'Exclusive Estate Management' } },
  { name: 'Nordhavn', coords: [55.7096, 12.5925], description: { da: 'Moderne Penthouse Care', en: 'Modern Penthouse Care' } },
  { name: 'Østerbro', coords: [55.7032, 12.5721], description: { da: 'Ambassade Vedligehold', en: 'Embassy Maintenance' } },
  { name: 'København K', coords: [55.6833, 12.5833], description: { da: 'Historisk Bevaring', en: 'Historic Preservation' } },
  { name: 'Frederiksberg C', coords: [55.6761, 12.5323], description: { da: 'Privat Villa Service', en: 'Private Villa Service' } },
];

const customIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="relative">
          <div class="absolute -inset-2 rounded-full bg-[#C5A059]/30 animate-ping"></div>
          <div class="relative bg-[#1B4B82] border border-[#C5A059]/50 p-1.5 rounded-full shadow-[0_0_15px_rgba(197,160,89,0.3)]">
            <svg viewBox="0 0 24 24" width="12" height="12" stroke="#C5A059" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function LeafletMapInner() {
  const { lang, t } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    fixLeafletIcon();
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full bg-slate-900 animate-pulse" />;

  return (
    <div className="w-full h-full relative group">
      <MapContainer
        center={[55.78, 12.56]}
        zoom={11}
        scrollWheelZoom={false}
        className="w-full h-full z-10"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {locations.map((loc) => (
          <Marker
            key={loc.name}
            position={loc.coords as [number, number]}
            icon={customIcon}
          >
            <Popup className="luxury-popup">
              <div className="flex flex-col gap-2 p-1">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2 gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy">{loc.name}</span>
                  <div className="bg-nordic-gold/10 px-2 py-0.5">
                    <span className="text-[8px] font-bold text-nordic-gold uppercase tracking-tighter">{t.serviceMap.badge}</span>
                  </div>
                </div>
                <p className="text-[10px] font-light text-slate-500 leading-relaxed italic m-0">
                  {loc.description[lang as keyof typeof loc.description]}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-6 border border-slate-100 hidden sm:block z-20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-nordic-gold" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy">{t.serviceMap.legendTitle}</span>
        </div>
        <p className="text-[9px] text-slate-500 uppercase tracking-widest leading-relaxed whitespace-pre-line">
          {t.serviceMap.legendText}
        </p>
      </div>

      <style jsx global>{`
        .luxury-popup .leaflet-popup-content-wrapper {
          border-radius: 0;
          padding: 0;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }
        .luxury-popup .leaflet-popup-content {
          margin: 12px;
          min-width: 180px;
        }
        .luxury-popup .leaflet-popup-tip {
          display: none;
        }
        .leaflet-container {
          background: #0f172a !important;
        }
      `}</style>
    </div>
  );
}
