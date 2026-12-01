import type { Metadata } from 'next';
import type { FaqEntry } from '@/lib/seo-schema';

export interface ExpatGuideSpec {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  readingTime: string;
  summary: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    checklist?: string[];
  }>;
  faqs: FaqEntry[];
  ctaHref: string;
  ctaLabel: string;
}

export function buildGuideMetadata(guide: ExpatGuideSpec): Metadata {
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: 'article',
      url: `/guides/${guide.slug}`,
    },
  };
}

export const EXPAT_GUIDES: Record<string, ExpatGuideSpec> = {
  'copenhagen-rental-deposit-flyttesyn-checklist': {
    slug: 'copenhagen-rental-deposit-flyttesyn-checklist',
    title: 'The Copenhagen Expat Guide to Getting Your Rental Deposit Back (Flyttesyn Checklist)',
    metaTitle: 'Copenhagen Rental Deposit & Flyttesyn Checklist (Lejeloven) | Nordic Handyman',
    metaDescription:
      'Practical guide to the 14-day Danish Lejeloven flyttesyn inspection, A/B-ordning rules, wall hole patching, paint matching, and bathroom silicone prep in Copenhagen.',
    eyebrow: 'Expat Rental Guide · Flyttesyn & Deposit Protection',
    readingTime: '6 min read',
    summary:
      'In Copenhagen, a 3-month deposit plus prepaid rent routinely equals 30,000–60,000+ DKK. Understanding Danish tenancy timelines, wall expectations, and pre-inspection prep prevents expensive surprise deductions.',
    sections: [
      {
        heading: '1. The 14-Day Lejeloven Inspection Rule (Fraflytningssyn)',
        paragraphs: [
          'Under the Danish Rent Act (Lejeloven), if your landlord rents out more than one residential unit, they must hold a formal move-out inspection (flyttesyn) and provide a written claim report (fraflytningsrapport) within 14 calendar days of key handover. If they miss the 14-day statutory deadline—or fail to send proper notice—they generally lose the right to claim repair deductions.',
          'Crucially, landlords typically require keys handed back 10–14 days before your lease end date so painters and trades can restore the unit before the next tenant arrives. Always confirm your exact key-handover date in writing.',
        ],
      },
      {
        heading: '2. "Normal Istandsættelse" vs. Old "Nyistandsættelse" & A/B-Ordning',
        paragraphs: [
          'For leases signed after July 2015, landlords can no longer demand full "like-new" restoration (nyistandsættelse) if walls and floors are not worn beyond normal refurbishment needs (normal istandsættelse). However, unfilled rawlplug holes, dark scuffs, nicotine/grease buildup, or unapproved wall colors regularly trigger full room-repainting charges billed at high contractor day rates.',
          'In Danish housing associations (almene boliger), also check whether your contract specifies A-ordning (restored when moving out using standard wear reduction) or B-ordning (ongoing maintenance account used during your stay).',
        ],
      },
      {
        heading: '3. High-ROI Pre-Flyttesyn Checklist (Do This 48–72 Hours Before Keys)',
        paragraphs: [
          'Fixing visible handyman and cosmetic details before the walkthrough dramatically reduces the items a landlord inspector flags on the report:',
        ],
        checklist: [
          'Pull plastic wall plugs cleanly instead of hammering them in—spackle, sand smooth, and spot-paint or repaint full walls where patched.',
          'Check paint gloss and color code (commonly Ral 9010 / Modehvid glans 5–10 on walls, glans 25–40 on woodwork/skirting).',
          'Renew darkened or cracked silicone joints around shower corners, sinks, and kitchen counters.',
          'Descale bathroom glass, faucets, and tile grout thoroughly; replace missing smoke-alarm batteries or burnt bulbs.',
          'Tighten loose door handles, kitchen cabinet hinges, and wardrobe doors; re-attach original ceiling rosette caps (lampeudtag covers) when removing your lamps.',
          'Take timestamped high-resolution photos of every wall, floor, and appliance immediately before handing back keys.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a landlord deduct the full wall repaint if I only drilled 4 holes?',
        answer:
          'Often yes—if holes are left unpatched or patched poorly with mismatched white paint, Danish inspectors frequently charge to repaint the entire wall or room so the sheen matches.',
      },
      {
        question: 'When should I book Move-Out Refresh before flyttesyn?',
        answer:
          'Book 2–4 days before your key handover so spackle, touch-up paint, and bathroom silicone cure cleanly prior to the landlord inspection.',
      },
    ],
    ctaHref: '/en/move-out-deposit-copenhagen',
    ctaLabel: 'See Deposit-Back Move-Out Refresh Package (from 6,500 DKK incl. VAT)',
  },

  'concrete-walls-ceiling-lamps-copenhagen': {
    slug: 'concrete-walls-ceiling-lamps-copenhagen',
    title:
      'Moving Into a Copenhagen Apartment? Why Concrete Walls and Missing Ceiling Lamps Catch Every Expat Off Guard',
    metaTitle: 'Drilling Concrete Walls & Ceiling Lamps in Copenhagen Apartments | Guide',
    metaDescription:
      'Why normal drills fail on Nordhavn/Ørestad/Carlsberg Byen concrete walls and how Danish ceiling lampeudtag boxes work when moving into a Copenhagen apartment.',
    eyebrow: 'Expat Setup Guide · Concrete Walls & Lighting',
    readingTime: '5 min read',
    summary:
      'New arrivals in Copenhagen are almost universally surprised by two things on move-in day: rock-hard reinforced concrete walls and bare plastic ceiling rosettes without any light fixtures.',
    sections: [
      {
        heading: '1. Reinforced Concrete Walls Need an SDS Rotary Hammer Drill',
        paragraphs: [
          'Across modern developments in Nordhavn (2150), Carlsberg Byen (1799), Ørestad (2300), and Sydhavn (2450), both exterior and interior structural walls are poured steel-reinforced concrete. Standard DIY cordless hammer drills overheat, burn out bits, or drift sideways.',
          'Safe TV wall mounting, IKEA PAX anti-tip anchoring, and heavy curtain rails require an SDS-plus rotary hammer drill with carbide masonry bits and properly rated expansion plugs (such as Fischer DuoPower/SX). Always also inspect for hidden vertical electrical conduits directly above outlets and switches before drilling.',
        ],
      },
      {
        heading: '2. Why Danish Rentals Have No Ceiling Lamps — And How Lampeudtag Works',
        paragraphs: [
          'Unlike many countries where ceiling downlights or flush lamps stay with the apartment, Danish rentals are delivered with only flush ceiling electrical outlet boxes (lampeudtag / DCL sockets). Tenants bring their own pendant lights and hook them up for the duration of the lease.',
          'Under Danish Sikkerhedsstyrelsen rules, connecting a standard lamp cord (max 250V) to an existing ceiling lampeudtag or plug does not require a licensed electrician—provided you do not modify fixed in-wall wiring or install recessed spotlights.',
        ],
        checklist: [
          'Check whether your ceiling uses traditional screw terminals (Fuga/LK lampeudtag) or modern DCL plug sockets.',
          'Keep the plastic lampeudtag cover and ceiling hook parts safely—you will need to reinstall them at move-out.',
          'Use proper strain-relief clips inside the lamp rosette and match wall anchors to concrete vs. drywall (gips) partitions.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a handyman hang my ceiling lamps in Copenhagen?',
        answer:
          'Yes, connecting lamps into existing ceiling lampeudtag boxes or swapping DCL plugs is permitted without electrical authorization. Installing brand-new circuits, switches, or recessed ceiling spots requires a licensed autoriseret el-installatør.',
      },
      {
        question: 'How do I tell if my wall is concrete or older Copenhagen plaster?',
        answer:
          'Modern Nordhavn/Carlsberg Byen flats typically have solid concrete structural walls and drywall partitions; pre-1940 Frederiksberg and Indre By flats often have brick facades and lime-plaster/lath interior walls requiring cavity toggles.',
      },
    ],
    ctaHref: '/en/handyman-copenhagen',
    ctaLabel: 'Book Move-In Ready Setup (from 3,900 DKK incl. VAT)',
  },

  'handyman-vs-autoriseret-el-vvs-denmark': {
    slug: 'handyman-vs-autoriseret-el-vvs-denmark',
    title: 'Handyman vs. Autoriseret El & VVS in Denmark: What Requires a Licensed Tradesperson',
    metaTitle: 'Handyman vs Autoriseret El & VVS in Denmark: Legal Compliance Guide',
    metaDescription:
      'Clear breakdown of Danish Sikkerhedsstyrelsen rules: which tasks an English-speaking handyman can handle vs. what legally requires an autoriseret el or VVS technician.',
    eyebrow: 'Compliance & E-E-A-T · Danish Trade Rules',
    readingTime: '5 min read',
    summary:
      'Denmark strictly regulates fixed electrical and pressurized plumbing work under Sikkerhedsstyrelsen. Knowing the exact boundary protects your home insurance and rental deposit.',
    sections: [
      {
        heading: '1. Electrical Work: What Handymen Can Do vs. Autoriseret El-Installatør',
        paragraphs: [
          'In Denmark, fixed electrical installations behind walls or inside the main breaker panel (eltavle) may only be installed or modified by a licensed autoriseret el-installatør. Doing uncertified fixed electrical work can void home insurance and cause severe flyttesyn penalties.',
        ],
        checklist: [
          'Allowed without authorization: hanging lamps on existing ceiling lampeudtag, replacing wall outlet faceplates (without changing wiring), assembling furniture, mounting smart-home hubs/TVs.',
          'Requires autoriseret el-installatør: adding new outlets or switches, opening/modifying the breaker panel (eltavle / HPFI), hardwiring induction cooktops (depending on existing plug vs fixed junction), recessed bathroom spots, EV chargers.',
        ],
      },
      {
        heading: '2. Plumbing & Heating: What Requires an Autoriseret VVS-Installatør',
        paragraphs: [
          'Similarly, pressurized water supply lines, concealed piping, gas appliances, district heating (fjernvarme), and drainage stacks fall under VVS authorization rules:',
        ],
        checklist: [
          'Allowed without authorization: renewing bathroom/kitchen silicone joints, cleaning traps/siphons, replacing a shower head/hose, swapping an existing faucet ONLY where an accessible local shut-off valve exists, tightening toilet seats.',
          'Requires autoriseret VVS-installatør: rerouting water pipes, installing new drains or floor heating (gulvvarme), modifying district heating (fjernvarme) manifolds, installing wet-room membranes, or connecting gas lines.',
        ],
      },
      {
        heading: '3. How Nordic Handyman Handles Compliance Automatically',
        paragraphs: [
          'When you upload 1–4 photos in our Photo-to-Quote flow, our scoping system automatically flags any indicator of fixed electrical (eltavle, recessed lighting, hardwired appliances) or VVS work (fjernvarme, concealed pipes, drainage). If authorization is required, we route that portion directly to our vetted autoriseret el or VVS partner.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does connecting a washing machine or dishwasher require a VVS license?',
        answer:
          'Connecting a machine to an existing ready-made aquastop water tap and drain spigot is normally allowed; creating new concealed water lines or drains requires an autoriseret VVS-installatør.',
      },
      {
        question: 'Can Nordic Handyman coordinate both regular handyman tasks and licensed el/VVS?',
        answer:
          'Yes. One bilingual coordinator scopes your photos, flags licensed scope upfront, and schedules our partnered autoriseret el or VVS specialist when needed.',
      },
    ],
    ctaHref: '/en#quote-intake',
    ctaLabel: 'Upload Photos for a Compliance-Checked Fixed Quote',
  },

  'servicefradrag-denmark-expats': {
    slug: 'servicefradrag-denmark-expats',
    title: '2026 Danish Servicefradrag & Håndværkerfradrag Guide for Renters and Expats',
    metaTitle: '2026 Servicefradrag & Håndværkerfradrag Denmark Guide for Expats | Nordic Handyman',
    metaDescription:
      'Learn how renters and homeowners in Denmark can claim ~26% tax relief via Servicefradrag (18,300 DKK in 2026) and Green Håndværkerfradrag (9,000 DKK) with SKAT-compliant labor/material invoices.',
    eyebrow: 'Expat Tax Guide · 2026 SKAT Rules',
    readingTime: '5 min read',
    summary:
      'Many international residents in Copenhagen do not realize that both tenants (lejeboliger) and homeowners can claim roughly 26% tax relief on eligible home maintenance labor—provided your invoice splits labor from materials properly.',
    sections: [
      {
        heading: '1. 2026–2027 Danish Deduction Limits (Per Adult in Household)',
        paragraphs: [
          'For 2026, Denmark allows up to 18,300 DKK per adult under Servicefradrag (rising to 18,800 DKK in 2027) and up to 9,000 DKK per adult under the Green Håndværkerfradrag (rising to 9,200 DKK in 2027). The tax deduction reduces your taxable income by roughly 26% of the eligible labor portion.',
          'Crucially, tenants in Danish rental apartments (lejeboliger) qualify for Servicefradrag on eligible work they pay for personally—you do not have to own the property.',
        ],
      },
      {
        heading: '2. Honest Guide: What Is Covered vs. What SKAT Excludes',
        paragraphs: [
          'We believe in 100% transparency so you never face rejected claims on TastSelv (skat.dk):',
        ],
        checklist: [
          'COVERED (Servicefradrag 2026): Garden & lawn care, hedge trimming, terrace/paving maintenance, gutter cleaning, home cleaning/window cleaning, burglar alarm installation, and appliance repair.',
          'COVERED (Green Håndværkerfradrag 2026): Qualifying energy/climate upgrades such as insulation, window sealing/energy glazing, or solar/heat-pump prep performed on owner-occupied homes.',
          'NOT COVERED BY SKAT: General indoor painting, spackling/wall patching, IKEA/wardrobe assembly, and hanging curtains or TVs. Those items cannot be claimed under Servicefradrag—even though we still give you a clean itemized invoice.',
        ],
      },
      {
        heading: '3. The Three Mandatory SKAT Invoice Requirements',
        paragraphs: [
          'SKAT strictly rejects deductions if any of these three conditions are missing: (1) Work must be performed by a VAT-registered Danish business (such as Nordic Handyman, CVR: 45009769), (2) Payment must be made digitally (bank transfer, MobilePay, card—never cash), and (3) The invoice must explicitly separate labor cost (arbejdsløn inkl. moms) from materials and transport (materialer & kørsel).',
          'Every Nordic Handyman Handover-Ready Dossier and invoice automatically splits Labor, Materials, and Transport so eligible outdoor, appliance, and alarm jobs are ready for skat.dk TastSelv.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can expats renting an apartment in Copenhagen claim Servicefradrag?',
        answer:
          'Yes. Renters paying Danish income tax who live at the address qualify for Servicefradrag on eligible labor costs (e.g., garden/terrace work, cleaning, alarm setup, appliance repair) paid digitally to a CVR company.',
      },
      {
        question: 'Does IKEA wardrobe assembly or indoor move-out painting qualify for Servicefradrag?',
        answer:
          'No. Under current SKAT rules, indoor furniture assembly, wall mounting, and routine interior painting are not eligible for Servicefradrag. Only qualifying categories (such as garden/terrace care, gutter cleaning, alarm installation, or appliance repair) qualify.',
      },
    ],
    ctaHref: '/en#quote-intake',
    ctaLabel: 'Get a Fixed Quote With SKAT-Split Invoice',
  },
};
