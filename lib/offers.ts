export const OFFER_TYPES = ['move_in', 'move_out', 'retainer', 'custom'] as const;
export type OfferType = (typeof OFFER_TYPES)[number];

export type Language = 'da' | 'en';
export type VatTreatment = 'inkl_moms' | 'ekskl_moms';
export type BillingMode = 'b2c_inkl_moms' | 'b2b_ekskl_moms';

export interface OfferDefinition {
  id: OfferType;
  slug: string;
  priceMinDkk: number;
  priceMaxDkk: number;
  defaultRecommendedDkk: number;
  billingUnit: 'fixed' | 'monthly';
  vatTreatment: VatTreatment;
  targetMarginRatio: number;
  requiresPhotos: boolean;
  image: string;
  da: {
    badge: string;
    name: string;
    shortTitle: string;
    priceLabel: string;
    vatNote: string;
    scopeCap: string;
    audience: string;
    summary: string;
    highlights: string[];
  };
  en: {
    badge: string;
    name: string;
    shortTitle: string;
    priceLabel: string;
    vatNote: string;
    scopeCap: string;
    audience: string;
    summary: string;
    highlights: string[];
  };
}

export const OFFER_CATALOG: Record<OfferType, OfferDefinition> = {
  move_in: {
    id: 'move_in',
    slug: 'ejendomspleje',
    priceMinDkk: 3900,
    priceMaxDkk: 7500,
    defaultRecommendedDkk: 4900,
    billingUnit: 'fixed',
    vatTreatment: 'inkl_moms',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/ejendomspleje-new.jpg',
    da: {
      badge: 'Expats & Relocation · B2C',
      name: 'Indflytningsklar Pakke',
      shortTitle: 'Indflytningsklar',
      priceLabel: '3.900 – 7.500 DKK inkl. moms',
      vatNote: 'Pris til private inkl. 25% moms (Markedsføringsloven)',
      scopeCap:
        'Startpakke (3.900 DKK inkl. moms): Op til 4 arbejdstimer eller op til 6 ophæng/samlinger inkl. standard rawlplugs og skruer. Større opgaver (f.eks. flere PAX-skabe) prissættes fast op til 7.500 DKK eller efter fotovurdering.',
      audience: 'Tilflyttere, UN/corporate relocation-tilskud & relocation-bureauer',
      summary:
        'Alt på plads på ét tosproget besøg inden for 48–72 timer: TV- og kunstophængning, gardinstænger, garderobesamling og belysning.',
      highlights: [
        'Startpris 3.900 DKK inkl. moms (maks. 4 timer / 6 punkter)',
        'Standard rawlplugs, skruer & beslag inkluderet',
        '48–72 timers SLA på dansk & engelsk',
        'Fotodokumenteret aflevering til dig eller relocation-konsulent',
      ],
    },
    en: {
      badge: 'Expats & Relocation · B2C',
      name: 'Move-In Ready Package',
      shortTitle: 'Move-In Ready',
      priceLabel: '3,900 – 7,500 DKK incl. VAT',
      vatNote: 'Consumer price incl. 25% Danish VAT (inkl. moms)',
      scopeCap:
        'Base tier (3,900 DKK incl. VAT): Capped at up to 4 labor hours or up to 6 mountings/assemblies, standard wall plugs & screws included. Larger multi-wardrobe jobs (e.g. multiple PAX units) are scoped up to 7,500 DKK or custom-quoted before confirmation.',
      audience: 'Incoming expats, settling-in grants & Copenhagen relocation agencies',
      summary:
        'Settled in one bilingual visit within 48–72 hours: TV and art hanging, curtain rails, wardrobe assembly, lighting setup, and minor fixes.',
      highlights: [
        'Base tier 3,900 DKK incl. VAT (up to 4 hrs / 6 tasks)',
        'Standard plugs, anchors & screws included',
        '48–72h guaranteed bilingual scheduling (EN / DA)',
        'Photo-verified completion report for grants or DSPs',
      ],
    },
  },
  move_out: {
    id: 'move_out',
    slug: 'flytning',
    priceMinDkk: 6500,
    priceMaxDkk: 18000,
    defaultRecommendedDkk: 9500,
    billingUnit: 'fixed',
    vatTreatment: 'inkl_moms',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/property-care-renovation.jpg',
    da: {
      badge: 'Flyttesyn & Depositum · B2C',
      name: 'Flyttesyn & Depositum-Sikring',
      shortTitle: 'Flyttesyn Refresh',
      priceLabel: '6.500 – 18.000 DKK inkl. moms',
      vatNote: 'Pris til private inkl. 25% moms (Markedsføringsloven)',
      scopeCap:
        'Startpakke (6.500 DKK inkl. moms): 1–2 værelses lejlighed op til 60 m² (maks. 8 arbejdstimer — spartling af rawlplug-huller, pletmaling, opfriskning af fuger/silikone og stramning af greb). Større boliger op til 18.000 DKK inkl. moms; ekskl. gulvafslibning.',
      audience: 'Lejere & expats der vil beskytte 30.000–60.000 DKK i depositum',
      summary:
        'Målrettet klargøring før fraflytningssyn inden for 48–72 timer, så dyre udlejersatser på spartling, maling og silikone undgås.',
      highlights: [
        'Startpris 6.500 DKK inkl. moms (op til 60 m² / 8 timer)',
        'Spartling, pletmaling & frisk sanitets-silikone',
        'Før/efter-fotorapport til udlejer eller flyttesyn',
        'Tidsplan tilpasset nøgleoverdragelse',
      ],
    },
    en: {
      badge: 'Deposit Protection · B2C',
      name: 'Deposit-Back Move-Out Refresh',
      shortTitle: 'Move-Out Refresh',
      priceLabel: '6,500 – 18,000 DKK incl. VAT',
      vatNote: 'Consumer price incl. 25% Danish VAT (inkl. moms)',
      scopeCap:
        'Base tier (6,500 DKK incl. VAT): 1–2 room apartment up to 60 m² (up to 8 hours: hole patching, touch-up wall painting, bathroom silicone refresh & fixture tightening). Larger apartments 80–160 m² scoped up to 18,000 DKK incl. VAT; excludes floor sanding.',
      audience: 'Tenants & expats protecting 30,000–60,000 DKK Danish deposits',
      summary:
        '48–72h turnaround prep ahead of Danish flyttesyn inspection to prevent disproportionate landlord repair deductions.',
      highlights: [
        'Base tier 6,500 DKK incl. VAT (up to 60 m² / 8 hrs)',
        'Hole patching, paint touch-ups & silicone refresh',
        'Before/after photo handover documentation',
        'Coordinated directly to your key-handover date',
      ],
    },
  },
  retainer: {
    id: 'retainer',
    slug: 'ambassadeservice',
    priceMinDkk: 2900,
    priceMaxDkk: 6900,
    defaultRecommendedDkk: 4500,
    billingUnit: 'monthly',
    vatTreatment: 'ekskl_moms',
    targetMarginRatio: 0.42,
    requiresPhotos: false,
    image: '/images/property-care-preventative.jpg',
    da: {
      badge: 'Erhverv & Udlejer · B2B',
      name: 'Månedlig Ejendoms- & Kontoraftale',
      shortTitle: 'Månedlig Aftale',
      priceLabel: '2.900 – 6.900 DKK/md. ekskl. moms',
      vatNote: 'Erhvervspris ekskl. 25% moms (B2B-fakturering)',
      scopeCap:
        'Basispakke (2.900 DKK/md. ekskl. moms): Op til 4 arbejdstimer/md. + kvartalsvis gennemgang + 48-timers SLA (kontor på 10–30 pers. eller 3–6 lejemål). Vækstpakke (6.900 DKK/md. ekskl. moms): Op til 10 timer/md. + månedligt eftersyn. Ekstra timer til fast partnerpris.',
      audience: 'Kontorer (10–60 pers.), privatklinikker & udlejere med 3–15 lejemål',
      summary:
        'Forebyggende eftersyn, garanteret 48-timers udbedring af småfejl, AV/kontoropsætning og sæsonvedligeholdelse på én samlet B2B-faktura.',
      highlights: [
        'Startpris 2.900 DKK/md. ekskl. moms (inkl. 4 timer/md.)',
        'Garanteret 48-timers SLA på løbende sager',
        'Én samlet tosproget kontakt & B2B-faktura',
        'Adgang til autoriseret el & VVS efter aftale',
      ],
    },
    en: {
      badge: 'Office, Clinic & Landlord · B2B',
      name: 'Monthly Office & Landlord Retainer',
      shortTitle: 'Monthly Retainer',
      priceLabel: '2,900 – 6,900 DKK/mo excl. VAT',
      vatNote: 'Business pricing excl. 25% VAT (ekskl. moms)',
      scopeCap:
        'Base tier (2,900 DKK/mo excl. VAT): Up to 4 service hours/month + quarterly preventative check + 48-hour SLA (10–30 person office or 3–6 units). Growth tier (6,900 DKK/mo excl. VAT): Up to 10 hours/month + monthly check. Overage hours billed at fixed partner rate.',
      audience: '10–60 person offices, private clinics & landlords with 3–15 units',
      summary:
        'Scheduled preventative maintenance, guaranteed 48-hour minor repairs, office/AV setups, and seasonal care on one clean B2B invoice.',
      highlights: [
        'Base tier 2,900 DKK/mo excl. VAT (4 hrs/mo included)',
        'Guaranteed 48-hour ticket response SLA',
        'Single bilingual contact & consolidated CVR billing',
        'Licensed autoriseret el & VVS escalation ready',
      ],
    },
  },
  custom: {
    id: 'custom',
    slug: 'custom',
    priceMinDkk: 2400,
    priceMaxDkk: 15000,
    defaultRecommendedDkk: 3900,
    billingUnit: 'fixed',
    vatTreatment: 'inkl_moms',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/property-care-carpentry.jpg',
    da: {
      badge: 'Photo-to-Quote · Fast Pris',
      name: 'Skræddersyet Opgave (Photo-to-Quote)',
      shortTitle: 'Specifik Opgave',
      priceLabel: 'Fra 2.400 DKK inkl. moms (B2B: ekskl. moms)',
      vatNote: 'Privat: inkl. moms · Erhverv/Relocation: ekskl. moms',
      scopeCap:
        'Mindste fastpris-opgave fra 2.400 DKK inkl. moms (op til 2,5 timer inkl. kørsel i Storkøbenhavn). Du modtager et præcist skriftligt fastpristilbud ud fra dine 1–4 fotos inden arbejde påbegyndes.',
      audience: 'Boligejere, internationale medarbejdere & kontorer i Storkøbenhavn',
      summary:
        'Upload 1–4 fotos og en kort note på dansk eller engelsk. Vi vurderer materialer, tidsforbrug og el/VVS-regler og sender fast tilbud på 15 min.',
      highlights: [
        'Fast pris før opstart (minimum 2.400 DKK inkl. moms)',
        'Automatisk tjek for lovpligtig autoriseret el/VVS',
        'København, Frederiksberg, Nordhavn, Lyngby & Hellerup',
      ],
    },
    en: {
      badge: 'Photo-to-Quote · Fixed Scope',
      name: 'Custom Property Job (Photo-to-Quote)',
      shortTitle: 'Custom Job',
      priceLabel: 'From 2,400 DKK incl. VAT (B2B: excl. VAT)',
      vatNote: 'Private: incl. VAT (inkl. moms) · B2B: excl. VAT (ekskl. moms)',
      scopeCap:
        'Minimum fixed-price dispatch from 2,400 DKK incl. VAT (up to 2.5 hours including Greater Copenhagen call-out). Exact scope and hardware estimate confirmed in writing from your 1–4 photos before work starts.',
      audience: 'Homeowners, expats, embassies & offices in Greater Copenhagen',
      summary:
        'Upload 1–4 photos and a brief note in English or Danish. We scope hardware, hours, and Danish licensed trade rules for a clear fixed quote.',
      highlights: [
        'Upfront fixed quote before booking (from 2,400 DKK incl. VAT)',
        'Automatic check for licensed Danish el/VVS rules',
        'Copenhagen, Frederiksberg, Nordhavn, Lyngby & Hellerup',
      ],
    },
  },
};

export function getOfferDefinition(offerType: OfferType): OfferDefinition {
  return OFFER_CATALOG[offerType];
}

export function formatVatLabel(vat: VatTreatment, lang: Language): string {
  if (vat === 'ekskl_moms') {
    return lang === 'da' ? 'ekskl. moms' : 'excl. VAT (ekskl. moms)';
  }
  return lang === 'da' ? 'inkl. moms' : 'incl. VAT (inkl. moms)';
}

export function isGreaterCopenhagenPostalCode(postalCode: string): boolean {
  const num = Number.parseInt(postalCode, 10);
  if (!Number.isFinite(num)) return false;
  return num >= 1000 && num <= 3699;
}
