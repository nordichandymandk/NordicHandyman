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
  { name: 'Rungsted', coords: [55.8841, 12.5471] },
  { name: 'Vedbæk', coords: [55.8519, 12.5649] },
  { name: 'Klampenborg', coords: [55.7749, 12.5886] },
  { name: 'Strandvejen', coords: [55.8200, 12.5700] },
  { name: 'Charlottenlund', coords: [55.7523, 12.5816] },
  { name: 'Hellerup', coords: [55.7337, 12.5786] },
  { name: 'Nordhavn', coords: [55.7096, 12.5925] },
  { name: 'Østerbro', coords: [55.7032, 12.5721] },
  { name: 'København K', coords: [55.6833, 12.5833] },
  { name: 'Frederiksberg C', coords: [55.6761, 12.5323] },
];

const customIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="relative group/pin">
          <div class="absolute -inset-2 rounded-full bg-[#C5A059]/30 animate-ping"></div>
          <div class="relative bg-[#1B4B82] border border-[#C5A059]/50 p-1.5 rounded-full shadow-[0_0_15px_rgba(197,160,89,0.3)] group-hover/pin:scale-125 transition-transform duration-300">
            <svg viewBox="0 0 24 24" width="12" height="12" stroke="#C5A059" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
        </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function MarkerWithHover({ loc, badgeText }: { loc: typeof locations[0], badgeText: string }) {
  const markerRef = React.useRef<L.Marker>(null);

  const eventHandlers = React.useMemo(() => ({
    mouseover() {
      if (markerRef.current) markerRef.current.openPopup();
    },
    mouseout() {
      if (markerRef.current) markerRef.current.closePopup();
    }
  }), []);

  return (
    <Marker
      position={loc.coords as [number, number]}
      icon={customIcon}
      ref={markerRef}
      eventHandlers={eventHandlers}
    >
      <Popup className="luxury-popup" closeButton={false}>
        <div className="flex flex-col gap-1 p-0">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-nordic-navy/40">{loc.name}</span>
            <div className="bg-nordic-gold px-14 py-8 shadow-lg flex items-center justify-center">
              <span className="text-[11px] font-bold text-white uppercase tracking-[0.3em] whitespace-nowrap leading-none">{badgeText}</span>
            </div>
          </div>
        </div>
      </Popup>
    </Marker>
  );
}

export default function LeafletMapInner() {
  const { t } = useLanguage();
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
          <MarkerWithHover key={loc.name} loc={loc} badgeText={t.serviceMap.badge} />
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
          background: white;
        }
        .luxury-popup .leaflet-popup-content {
          margin: 12px;
          min-width: fit-content;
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
