export const OFFER_TYPES = ['move_in', 'move_out', 'retainer', 'custom'] as const;
export type OfferType = (typeof OFFER_TYPES)[number];

export type Language = 'da' | 'en';

export interface OfferDefinition {
  id: OfferType;
  slug: string;
  priceMinDkk: number;
  priceMaxDkk: number;
  defaultRecommendedDkk: number;
  billingUnit: 'fixed' | 'monthly';
  targetMarginRatio: number;
  requiresPhotos: boolean;
  image: string;
  da: {
    badge: string;
    name: string;
    shortTitle: string;
    priceLabel: string;
    audience: string;
    summary: string;
    highlights: string[];
  };
  en: {
    badge: string;
    name: string;
    shortTitle: string;
    priceLabel: string;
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
    defaultRecommendedDkk: 5500,
    billingUnit: 'fixed',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/ejendomspleje-new.jpg',
    da: {
      badge: 'Expats & Relocation',
      name: 'Indflytningsklar Pakke',
      shortTitle: 'Indflytningsklar',
      priceLabel: '3.900 – 7.500 DKK',
      audience: 'Tilflyttere, relocation-bureauer & internationale HR-afdelinger',
      summary:
        'Alt på plads på ét tosproget besøg: TV- og kunstophængning, gardinstænger, garderobe- og møbelsamling, belysning samt finjustering.',
      highlights: [
        'Fast pris uden overraskelser',
        '1 koordineret besøg (DA / EN)',
        'Vægbeslag & materialer klar på forhånd',
        'Særskilt faktura til relocation / arbejdsgiver',
      ],
    },
    en: {
      badge: 'Expats & Relocation',
      name: 'Move-In Ready Package',
      shortTitle: 'Move-In Ready',
      priceLabel: '3,900 – 7,500 DKK',
      audience: 'Relocating staff, relocation agencies & international HR desks',
      summary:
        'Everything mounted and settled in one bilingual visit: TV and art hanging, curtain rails, wardrobe assembly, lighting setup, and minor fixes.',
      highlights: [
        'Transparent fixed-price package',
        'Single coordinated visit (EN / DA)',
        'Anchors, wall plugs & hardware included',
        'Clean corporate / relocation invoicing',
      ],
    },
  },
  move_out: {
    id: 'move_out',
    slug: 'flytning',
    priceMinDkk: 6500,
    priceMaxDkk: 18000,
    defaultRecommendedDkk: 11500,
    billingUnit: 'fixed',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/property-care-renovation.jpg',
    da: {
      badge: 'Flyttesyn & Depositum',
      name: 'Flyttesyn & Depositum-Sikring',
      shortTitle: 'Flyttesyn Refresh',
      priceLabel: '6.500 – 18.000 DKK',
      audience: 'Lejere & expats der vil beskytte 30.000–60.000 DKK i depositum',
      summary:
        'Spartling af huller, plet- eller fuld maling, frisk silikone/fuger og opstramning af beslag før flyttesyn, så dyre udbedringsfradrag undgås.',
      highlights: [
        'Målrettet danske flyttesyn-krav',
        'Spartling, pletmaling & silikoneopfriskning',
        'Dokumentation med før/efter-billeder',
        'Hurtig færdiggørelse før nøgleoverdragelse',
      ],
    },
    en: {
      badge: 'Deposit Protection',
      name: 'Deposit-Back Move-Out Refresh',
      shortTitle: 'Move-Out Refresh',
      priceLabel: '6,500 – 18,000 DKK',
      audience: 'Tenants & expats protecting 30,000–60,000 DKK Danish deposits',
      summary:
        'Wall patching, touch-up painting, silicone and grout refresh, and hardware tightening ahead of flyttesyn inspection to prevent heavy deposit deductions.',
      highlights: [
        'Scoped for strict Danish flyttesyn standards',
        'Patching, paint finish & bathroom silicone',
        'Before/after photo handover report',
        'Turnaround aligned to key-handover dates',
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
    targetMarginRatio: 0.42,
    requiresPhotos: false,
    image: '/images/property-care-preventative.jpg',
    da: {
      badge: 'Kontor, Klinik & Udlejer',
      name: 'Månedlig Ejendoms- & Kontoraftale',
      shortTitle: 'Månedlig Aftale',
      priceLabel: '2.900 – 6.900 DKK/md.',
      audience: 'Kontorer (10–60 pers.), privatklinikker & udlejere med 3–15 lejemål',
      summary:
        'Forebyggende eftersyn, hurtig 48-timers udbedring af småfejl, kontor- og AV-opsætning samt sæsonvedligeholdelse på én samlet månedsaftale.',
      highlights: [
        '48-timers responstid på løbende opgaver',
        'Fast månedligt eftersyn & sæsoncheck',
        'Én samlet tosproget kontakt & B2B-faktura',
        'Adgang til autoriseret el & VVS ved behov',
      ],
    },
    en: {
      badge: 'Office, Clinic & Landlord MRR',
      name: 'Monthly Office & Landlord Retainer',
      shortTitle: 'Monthly Retainer',
      priceLabel: '2,900 – 6,900 DKK/mo',
      audience: '10–60 person offices, clinics & landlords with 3–15 units',
      summary:
        'Preventative checks, guaranteed 48-hour minor repairs, office/AV setups, and seasonal property care under one predictable monthly retainer.',
      highlights: [
        '48-hour response SLA for minor repairs',
        'Scheduled preventative walkthroughs',
        'Single bilingual contact & clean B2B billing',
        'Vetted autoriseret el & VVS escalation',
      ],
    },
  },
  custom: {
    id: 'custom',
    slug: 'custom',
    priceMinDkk: 2400,
    priceMaxDkk: 15000,
    defaultRecommendedDkk: 4200,
    billingUnit: 'fixed',
    targetMarginRatio: 0.4,
    requiresPhotos: true,
    image: '/images/property-care-carpentry.jpg',
    da: {
      badge: 'Photo-to-Quote',
      name: 'Skræddersyet Opgave (Photo-to-Quote)',
      shortTitle: 'Specifik Opgave',
      priceLabel: 'Fast tilbud inden for 15 min.',
      audience: 'Boligejere, ambassader & erhverv i Storkøbenhavn',
      summary:
        'Upload 1–4 fotos og en kort beskrivelse på dansk eller engelsk. Vi gennemgår omfanget og vender hurtigt tilbage med et klart fastpristilbud.',
      highlights: [
        'Klar fast pris før opstart',
        'Tjek for lovpligtig autoriseret el/VVS',
        'Storkøbenhavn, Frederiksberg, Nordhavn & Nordsjælland',
      ],
    },
    en: {
      badge: 'Photo-to-Quote',
      name: 'Custom Property Job (Photo-to-Quote)',
      shortTitle: 'Custom Job',
      priceLabel: 'Fixed quote within 15 min',
      audience: 'Homeowners, embassies & offices in Greater Copenhagen',
      summary:
        'Upload 1–4 photos and a brief note in English or Danish. We scope materials, trade compliance, and turnaround for a clear fixed-price offer.',
      highlights: [
        'Upfront fixed price before work begins',
        'Automatic check for licensed el/VVS rules',
        'Copenhagen, Frederiksberg, Nordhavn, Lyngby & Hellerup',
      ],
    },
  },
};

export function getOfferDefinition(offerType: OfferType): OfferDefinition {
  return OFFER_CATALOG[offerType];
}

export function isGreaterCopenhagenPostalCode(postalCode: string): boolean {
  const num = Number.parseInt(postalCode, 10);
  if (!Number.isFinite(num)) return false;
  return num >= 1000 && num <= 3699;
}
