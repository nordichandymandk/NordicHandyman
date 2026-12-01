'use client';

import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import type { Language } from '@/lib/offers';
import type { CoverageZoneCard } from '@/components/service-coverage-section';

interface DistrictNode {
  id: string;
  zoneId: string;
  label: string;
  postcode: string;
  sublabel?: string;
  x: number;
  y: number;
  labelAnchor: 'start' | 'end' | 'middle';
  dx: number;
  dy: number;
}

const DISTRICT_NODES: DistrictNode[] = [
  // Zone 3: Hellerup, Gentofte & Lyngby (2800–2930)
  {
    id: 'lyngby',
    zoneId: 'hellerup-gentofte-lyngby',
    label: 'Lyngby',
    postcode: '2800',
    sublabel: 'Novo / Novonesis',
    x: 185,
    y: 74,
    labelAnchor: 'start',
    dx: 12,
    dy: -2,
  },
  {
    id: 'gentofte',
    zoneId: 'hellerup-gentofte-lyngby',
    label: 'Gentofte',
    postcode: '2820',
    x: 245,
    y: 126,
    labelAnchor: 'end',
    dx: -12,
    dy: 4,
  },
  {
    id: 'hellerup',
    zoneId: 'hellerup-gentofte-lyngby',
    label: 'Hellerup',
    postcode: '2900',
    x: 344,
    y: 142,
    labelAnchor: 'start',
    dx: 12,
    dy: 2,
  },
  // Zone 2: Nordhavn, Østerbro & Frederiksberg (2100, 2150, 1800–2000)
  {
    id: 'nordhavn',
    zoneId: 'nordhavn-osterbro-frederiksberg',
    label: 'Nordhavn',
    postcode: '2150',
    sublabel: 'UN City',
    x: 422,
    y: 204,
    labelAnchor: 'start',
    dx: 12,
    dy: -2,
  },
  {
    id: 'osterbro',
    zoneId: 'nordhavn-osterbro-frederiksberg',
    label: 'Østerbro',
    postcode: '2100',
    x: 312,
    y: 224,
    labelAnchor: 'end',
    dx: -12,
    dy: -2,
  },
  {
    id: 'frederiksberg',
    zoneId: 'nordhavn-osterbro-frederiksberg',
    label: 'Frederiksberg',
    postcode: '1800–2000',
    x: 192,
    y: 288,
    labelAnchor: 'end',
    dx: -12,
    dy: 4,
  },
  // Zone 1: Indre By, Vesterbro & Amager (1000–1799, 2300–2450)
  {
    id: 'indre-by',
    zoneId: 'inner-vesterbro-amager',
    label: 'Indre By',
    postcode: '1000–1499',
    x: 326,
    y: 304,
    labelAnchor: 'start',
    dx: 12,
    dy: -4,
  },
  {
    id: 'vesterbro',
    zoneId: 'inner-vesterbro-amager',
    label: 'Vesterbro · Carlsberg',
    postcode: '1500–1799',
    x: 222,
    y: 368,
    labelAnchor: 'end',
    dx: -12,
    dy: 6,
  },
  {
    id: 'amager',
    zoneId: 'inner-vesterbro-amager',
    label: 'Amager · Ørestad',
    postcode: '2300–2450',
    x: 404,
    y: 394,
    labelAnchor: 'start',
    dx: 12,
    dy: 4,
  },
];

export function CopenhagenCoverageMap({
  zones,
  activeZoneId,
  onSelectZone,
  onPrefillZone,
  lang,
}: {
  zones: CoverageZoneCard[];
  activeZoneId: string;
  onSelectZone: (zoneId: string) => void;
  onPrefillZone: (zone: CoverageZoneCard) => void;
  lang: Language;
}) {
  const activeZone = zones.find((z) => z.id === activeZoneId) ?? zones[1];
  const copy = activeZone[lang];

  return (
    <div className="bg-[#0F2744] text-white border border-nordic-navy/40 shadow-xl flex flex-col justify-between h-full overflow-hidden">
      {/* Top Status Strip */}
      <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.22em]">
        <span className="flex items-center gap-2 text-nordic-gold">
          <MapPin className="w-3.5 h-3.5" />
          {lang === 'da' ? 'Storkøbenhavn · 1000–2990' : 'Greater Copenhagen · 1000–2990'}
        </span>
        <span className="inline-flex items-center gap-1.5 text-white/70 bg-white/5 px-2.5 py-1 border border-white/10">
          <ShieldCheck className="w-3 h-3 text-nordic-gold" />
          {lang === 'da' ? '0 ms SVG · Uden Map-Cookies' : '0 ms SVG · Zero Map Cookies'}
        </span>
      </div>

      {/* Custom Brand-Palette Greater Copenhagen SVG Map */}
      <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] bg-gradient-to-br from-[#0F2744] via-[#133258] to-[#173D6A]">
        <svg
          viewBox="0 0 560 450"
          role="img"
          aria-label={
            lang === 'da'
              ? 'Interaktivt kort over Storkøbenhavn med dækningszoner for Indre By, Nordhavn, Frederiksberg, Hellerup og Lyngby'
              : 'Interactive Greater Copenhagen service coverage SVG map showing Indre By, Nordhavn, Frederiksberg, Hellerup, and Lyngby'
          }
          className="w-full h-full block select-none"
        >
          <defs>
            <linearGradient id="oresundWater" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B4B82" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#3A74A4" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="cphLand" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#163558" />
              <stop offset="100%" stopColor="#1B416C" />
            </linearGradient>
          </defs>

          {/* Subtle architectural grid lines */}
          <g stroke="#9BB8D3" strokeOpacity="0.08" strokeWidth="1">
            <line x1="0" y1="90" x2="560" y2="90" />
            <line x1="0" y1="180" x2="560" y2="180" />
            <line x1="0" y1="270" x2="560" y2="270" />
            <line x1="0" y1="360" x2="560" y2="360" />
            <line x1="140" y1="0" x2="140" y2="450" />
            <line x1="280" y1="0" x2="280" y2="450" />
            <line x1="420" y1="0" x2="420" y2="450" />
          </g>

          {/* Oresund sea backdrop on east */}
          <rect x="0" y="0" width="560" height="450" fill="url(#oresundWater)" />

          {/* Zealand Mainland & Coastal Contour (Nordhavn pier jut, Hellerup coastline, Inner Harbor channel) */}
          <path
            d="M 0,0 L 340,0 L 352,48 L 368,118 L 374,162 L 452,188 L 448,220 L 392,226 L 382,258 L 366,296 L 352,332 L 320,378 L 288,450 L 0,450 Z"
            fill="url(#cphLand)"
            stroke="#9BB8D3"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          {/* Amager Island across the harbor strait */}
          <path
            d="M 380,312 L 448,302 L 492,344 L 478,450 L 325,450 L 350,368 Z"
            fill="url(#cphLand)"
            stroke="#9BB8D3"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />

          {/* Copenhagen Lakes (Soerne) landmark silhouette */}
          <path
            d="M 286,248 L 296,252 L 282,294 L 272,288 Z M 269,295 L 279,299 L 267,330 L 258,325 Z"
            fill="#3A74A4"
            fillOpacity="0.45"
          />

          {/* Strandvejen / S-train arterial spine connecting all core districts */}
          <path
            d="M 185,74 L 245,126 L 344,142 L 312,224 L 326,304 L 222,368 M 312,224 L 422,204 M 192,288 L 326,304 L 404,394"
            fill="none"
            stroke="#9BB8D3"
            strokeOpacity="0.28"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Clickable Zone Halo Regions */}
          {/* Zone 3: Hellerup, Gentofte & Lyngby */}
          <ellipse
            cx="264"
            cy="118"
            rx="116"
            ry="62"
            onClick={() => onSelectZone('hellerup-gentofte-lyngby')}
            className="cursor-pointer transition-all duration-300"
            fill="#C5A059"
            fillOpacity={activeZoneId === 'hellerup-gentofte-lyngby' ? 0.16 : 0.04}
            stroke="#C5A059"
            strokeOpacity={activeZoneId === 'hellerup-gentofte-lyngby' ? 0.85 : 0.22}
            strokeWidth={activeZoneId === 'hellerup-gentofte-lyngby' ? 1.5 : 1}
            strokeDasharray="5 4"
          />

          {/* Zone 2: Nordhavn, Osterbro & Frederiksberg */}
          <ellipse
            cx="306"
            cy="242"
            rx="150"
            ry="66"
            onClick={() => onSelectZone('nordhavn-osterbro-frederiksberg')}
            className="cursor-pointer transition-all duration-300"
            fill="#C5A059"
            fillOpacity={activeZoneId === 'nordhavn-osterbro-frederiksberg' ? 0.16 : 0.04}
            stroke="#C5A059"
            strokeOpacity={activeZoneId === 'nordhavn-osterbro-frederiksberg' ? 0.85 : 0.22}
            strokeWidth={activeZoneId === 'nordhavn-osterbro-frederiksberg' ? 1.5 : 1}
            strokeDasharray="5 4"
          />

          {/* Zone 1: Indre By, Vesterbro & Amager */}
          <ellipse
            cx="318"
            cy="358"
            rx="128"
            ry="68"
            onClick={() => onSelectZone('inner-vesterbro-amager')}
            className="cursor-pointer transition-all duration-300"
            fill="#C5A059"
            fillOpacity={activeZoneId === 'inner-vesterbro-amager' ? 0.16 : 0.04}
            stroke="#C5A059"
            strokeOpacity={activeZoneId === 'inner-vesterbro-amager' ? 0.85 : 0.22}
            strokeWidth={activeZoneId === 'inner-vesterbro-amager' ? 1.5 : 1}
            strokeDasharray="5 4"
          />

          {/* Water & Extended Greater Copenhagen hints */}
          <text
            x="498"
            y="84"
            textAnchor="middle"
            fill="#9BB8D3"
            fillOpacity="0.45"
            fontSize="10"
            letterSpacing="3"
            fontWeight="700"
          >
            ØRESUND
          </text>
          <text x="26" y="52" fill="#9BB8D3" fillOpacity="0.55" fontSize="9" fontWeight="500">
            Bagsværd 2880 · Virum 2830
          </text>
          <text x="86" y="408" fill="#9BB8D3" fillOpacity="0.55" fontSize="9" fontWeight="500">
            Valby 2500
          </text>

          {/* Interactive District Pins */}
          {DISTRICT_NODES.map((node) => {
            const isActive = node.zoneId === activeZoneId;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} (${node.postcode})`}
                onClick={() => onSelectZone(node.zoneId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectZone(node.zoneId);
                  }
                }}
                className="cursor-pointer group focus:outline-none"
              >
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="13"
                    fill="#C5A059"
                    fillOpacity="0.22"
                    stroke="#C5A059"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? '5.5' : '4'}
                  fill={isActive ? '#C5A059' : '#9BB8D3'}
                  stroke="#0F2744"
                  strokeWidth="1.5"
                />
                <text
                  x={node.x + node.dx}
                  y={node.y + node.dy}
                  textAnchor={node.labelAnchor}
                  fill={isActive ? '#FFFFFF' : '#CBD5E1'}
                  fontSize={isActive ? '11.5' : '10.5'}
                  fontWeight={isActive ? '700' : '500'}
                >
                  {node.label}
                </text>
                <text
                  x={node.x + node.dx}
                  y={node.y + node.dy + 12}
                  textAnchor={node.labelAnchor}
                  fill={isActive ? '#C5A059' : '#9BB8D3'}
                  fontSize="9"
                  fontWeight="600"
                >
                  {node.postcode}
                  {node.sublabel ? ` · ${node.sublabel}` : ''}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Interactive Active Zone Strip */}
      <div className="px-5 py-4 bg-white/[0.06] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-nordic-gold">
            {activeZone.postcodes} · {lang === 'da' ? 'Aktiv Zone (48–72t SLA)' : 'Active Zone (48–72h SLA)'}
          </div>
          <div className="font-serif text-lg text-white">{copy.title}</div>
        </div>
        <button
          type="button"
          onClick={() => onPrefillZone(activeZone)}
          className="inline-flex items-center justify-center gap-2 h-10 px-4 bg-nordic-gold text-nordic-navy hover:bg-white transition-colors text-[10px] font-bold uppercase tracking-[0.2em] shrink-0"
        >
          {lang === 'da' ? 'Vælg på kort & upload fotos' : 'Prefill Zone Quote'}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
