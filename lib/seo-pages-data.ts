import type { Metadata } from 'next';
import type { SeoIntentPageSpec } from '@/components/seo-landing-page';

export function buildIntentMetadata(spec: SeoIntentPageSpec): Metadata {
  return {
    title: spec.metaTitle,
    description: spec.metaDescription,
    alternates: {
      canonical: spec.canonicalPath,
      languages: {
        'da-DK': spec.alternateDaPath,
        'en-DK': spec.alternateEnPath,
      },
    },
    openGraph: {
      title: spec.metaTitle,
      description: spec.metaDescription,
      url: spec.canonicalPath,
      images: [{ url: spec.heroImage }],
    },
  };
}

export const INTENT_PAGES: Record<string, SeoIntentPageSpec> = {
  handymanEn: {
    lang: 'en',
    canonicalPath: '/en/handyman-copenhagen',
    alternateDaPath: '/da/handyman-koebenhavn',
    alternateEnPath: '/en/handyman-copenhagen',
    metaTitle: 'IKEA Assembly, Curtain Rails & Concrete Wall Handyman Copenhagen',
    metaDescription:
      'English & Danish handyman in Copenhagen for IKEA PAX assembly, concrete wall drilling, curtain rails & lamp hookups. Fixed-price setup from 3,900 DKK incl. VAT (inkl. moms).',
    eyebrow: 'IKEA Assembly & Apartment Setup · Copenhagen',
    h1: 'IKEA Assembly, Concrete Wall Drilling & Apartment Setup in Copenhagen.',
    subcopy:
      'Built for expats surrounded by flat-pack boxes: SDS concrete drilling, IKEA PAX anchoring, curtain rails, and ceiling lamp hookups in one visit from 3,900 DKK incl. VAT (inkl. moms).',
    heroImage: '/images/Hero section Cover - Nordic handyman .jpg',
    initialOffer: 'move_in',
    priceDkkForSchema: '3900',
    vatIncludedForSchema: true,
    sections: [
      {
        heading: 'Why Copenhagen Apartments Catch Newcomers Off Guard',
        body: [
          'Most modern rentals in Nordhavn, Ørestad, Carlsberg Byen, and newly renovated Frederiksberg properties have steel-reinforced concrete walls and ceilings. Standard household cordless drills bounce right off them—requiring an SDS rotary hammer drill and proper Fischer concrete anchors.',
          'Danish apartments are also typically handed over with bare ceiling electrical boxes (lampeudtag) and zero curtain rails or ceiling fixtures. We arrive with concrete anchors, plaster toggles, ladders, and standard hardware so everything is finished in one bilingual visit.',
        ],
        bullets: [
          'TV wall mounts (concrete, brick, or drywall) + cable neatening',
          'IKEA PAX, BESTÅ, and wardrobe assembly anchored safely to walls',
          'Curtain rails, blinds, mirrors, shelving & heavy framed art',
          'Standard lamp hookups into existing Danish lampeudtag ceiling boxes',
        ],
      },
      {
        heading: 'Clear Pricing & Scope Limits (inkl. moms)',
        body: [
          'Move-In Ready base package is 3,900 DKK incl. 25% Danish VAT (inkl. moms) and covers up to 4 labor hours or up to 6 standard mountings/assemblies, with plugs and screws included. Larger multi-room setups or 3+ PAX wardrobes are priced transparently up to 7,500 DKK incl. moms (or quoted from your photos in 15 minutes).',
          'Any work requiring fixed electrical rewiring or pressurized plumbing is flagged upfront and routed to our partnered autoriseret el/VVS technicians under Danish law.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you drill into reinforced concrete walls in Nordhavn or Østerbro?',
        answer:
          'Yes. Our teams bring SDS-plus rotary hammer drills and proper concrete plugs/anchors suited to Danish concrete buildings as well as hollow-wall toggles for older plaster walls.',
      },
      {
        question: 'What does the 3,900 DKK incl. VAT Move-In Ready package include?',
        answer:
          'Up to 4 labor hours or up to 6 mountings/assemblies with standard plugs and screws included. Upload 1–4 photos and a brief list so we confirm the exact fixed price before arrival.',
      },
      {
        question: 'Do you provide a Danish invoice with CVR for employer relocation grants?',
        answer:
          'Yes. Every invoice includes Nordic Handyman CVR 45009769, itemized scope, and explicit VAT breakdown (inkl. moms for personal grants, or ekskl. moms for B2B agency billing).',
      },
    ],
    relatedLinks: [
      { href: '/guides/concrete-walls-ceiling-lamps-copenhagen', label: 'Guide: Concrete Walls & Ceiling Lamps in DK' },
      { href: '/en/move-out-deposit-copenhagen', label: 'Move-Out Repairs & Deposit Prep' },
      { href: '/areas/nordhavn-osterbro', label: 'Local Coverage: Nordhavn & Østerbro' },
      { href: '/guides/handyman-vs-autoriseret-el-vvs-denmark', label: 'Guide: Autoriseret El & VVS Rules' },
      { href: '/en/relocation-partners', label: 'For Relocation Agencies & HR Teams' },
    ],
  },

  handymanDa: {
    lang: 'da',
    canonicalPath: '/da/handyman-koebenhavn',
    alternateDaPath: '/da/handyman-koebenhavn',
    alternateEnPath: '/en/handyman-copenhagen',
    metaTitle: 'IKEA-Samling, Betonboring & Montering København | Fast Pris inkl. moms',
    metaDescription:
      'Handyman i København til IKEA PAX-samling, boring i betonvægge, TV-ophængning, gardiner og lampeopsætning fra 3.900 DKK inkl. moms. Få fast tilbud ud fra fotos på 15 minutter.',
    eyebrow: 'Montering & Indflytning · Storkøbenhavn',
    h1: 'IKEA-Samling, Betonboring, Gardiner & Ophængning i København.',
    subcopy:
      'Vi klarer betonvægge, PAX-skabe, gardinstænger, TV-beslag og lampeudtag på ét samlet besøg fra 3.900 DKK inkl. moms — på dansk og engelsk.',
    heroImage: '/images/Hero section Cover - Nordic handyman .jpg',
    initialOffer: 'move_in',
    priceDkkForSchema: '3900',
    vatIncludedForSchema: true,
    sections: [
      {
        heading: 'Alt monteret på ét koordineret besøg',
        body: [
          'Uanset om du flytter ind i nybyg i Nordhavn med hårde betonlofter eller en klassisk Frederiksberg-lejlighed med pudsede vægge, medbringer vores hold borehammer, rawlplugs og standardbeslag.',
          'Du uploader blot 1–4 fotos og en kort liste, så vender vi tilbage med en klar fast pris før vi kører ud.',
        ],
        bullets: [
          'TV-ophængning, hylder, spejle & kunst i beton eller gips',
          'Samling & vægfastgørelse af IKEA PAX og garderobeskabe',
          'Gardinstænger, rullegardiner & persienner',
          'Tilslutning af lamper i eksisterende lampeudtag',
        ],
      },
      {
        heading: 'Gennemsigtig pakkeafgrænsning inkl. moms',
        body: [
          'Indflytningsklar startpakke koster 3.900 DKK inkl. 25% moms og dækker op til 4 arbejdstimer eller op til 6 ophæng/samlinger inkl. standard rawlplugs og skruer. Større opgaver prissættes fast op til 7.500 DKK inkl. moms efter fotovurdering.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hvad dækker startpakken til 3.900 DKK inkl. moms?',
        answer:
          'Op til 4 timers arbejde eller op til 6 standardophæng/samlinger inkl. plugs og skruer. Større opgaver som flere garderobeskabe prissættes fast på forhånd ud fra dine fotos.',
      },
      {
        question: 'Hvornår kræver opgaven autoriseret el eller VVS?',
        answer:
          'Opsætning i eksisterende lampeudtag må udføres uden autorisation, mens nye faste el-udtag, eltavle eller skjulte vandrør kræver autoriseret partner — det flagges automatisk i vores tilbud.',
      },
    ],
    relatedLinks: [
      { href: '/da/istandsaettelse-flyttesyn-koebenhavn', label: 'Istandsættelse & Flyttesyn København' },
      { href: '/da/ejendomsservice-erhverv-koebenhavn', label: 'Ejendomsservice Erhverv København' },
      { href: '/areas/nordhavn-osterbro', label: 'Lokal side: Nordhavn & Østerbro' },
      { href: '/guides/concrete-walls-ceiling-lamps-copenhagen', label: 'Guide: Betonvægge & Lampeudtag' },
    ],
  },

  moveOutEn: {
    lang: 'en',
    canonicalPath: '/en/move-out-deposit-copenhagen',
    alternateDaPath: '/da/istandsaettelse-flyttesyn-koebenhavn',
    alternateEnPath: '/en/move-out-deposit-copenhagen',
    metaTitle: 'Move-Out Repairs & Flyttesyn Prep Copenhagen | Protect Your Deposit',
    metaDescription:
      'Deposit-back move-out repairs and flyttesyn prep in Copenhagen from 6,500 DKK incl. VAT (inkl. moms). Wall hole patching, touch-up paint, bathroom silicone & photo handover report.',
    eyebrow: 'Move-Out Repairs & Flyttesyn · Deposit Protection',
    h1: 'Move-Out Repairs & Flyttesyn Prep in Copenhagen — Protect Your Deposit.',
    subcopy:
      'Fix drill holes, scuffs, bathroom silicone, and loose fixtures before your Danish move-out inspection from 6,500 DKK incl. VAT (inkl. moms) within 48–72 hours.',
    heroImage: '/images/property-care-renovation.jpg',
    initialOffer: 'move_out',
    priceDkkForSchema: '6500',
    vatIncludedForSchema: true,
    sections: [
      {
        heading: 'Avoid 30,000–60,000 DKK Landlord Repair Deductions',
        body: [
          'Danish rental contracts impose strict move-out standards (flyttesyn). Under Lejeloven, landlords inspect within 14 days after handover and often bill top-rate contractor charges if walls show unfilled rawlplug holes, mismatched paint patches, or cracked bathroom silicone.',
          'Our Move-Out Refresh package resolves cosmetic and handyman items ahead of key handover—and delivers a timestamped before/after photo report in English and Danish.',
        ],
        bullets: [
          'Proper removal of rawlplugs, spackle filling & sanding flush',
          'Color-matched touch-up or full wall repainting (mat acrylic/glans)',
          'Bathroom & kitchen silicone joint renewal and loose handle tightening',
          'Before/after photo handover documentation for landlord or relocation agency',
        ],
      },
      {
        heading: 'Transparent Package Scope (inkl. moms)',
        body: [
          'Base Move-Out Refresh is 6,500 DKK incl. VAT (inkl. moms) for 1–2 room apartments up to 60 m² (up to 8 labor hours). Larger 3–5 room apartments (80–160 m²) are quoted cleanly up to 18,000 DKK incl. VAT from your photos. Floor sanding is quoted separately if required.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you schedule repairs 48–72 hours before my flyttesyn inspection?',
        answer:
          'Yes. Most move-out bookings are scheduled around your moving-van date and key handover so paint and silicone cure before the landlord walkthrough.',
      },
      {
        question: 'Does the 6,500 DKK incl. VAT tier include full apartment repainting?',
        answer:
          'The 6,500 DKK base tier covers 1–2 rooms up to 60 m² (up to 8 hours of patching, touch-ups, silicone, and hardware). Full-apartment repaints on larger flats are fixed-quoted up to 18,000 DKK incl. VAT after reviewing your photos.',
      },
    ],
    relatedLinks: [
      { href: '/guides/copenhagen-rental-deposit-flyttesyn-checklist', label: 'Read: Copenhagen Flyttesyn Deposit Checklist' },
      { href: '/en/handyman-copenhagen', label: 'Move-In Ready Setup in Copenhagen' },
      { href: '/areas/frederiksberg-indre-by', label: 'Local Coverage: Frederiksberg & Indre By' },
      { href: '/en/relocation-partners', label: 'For Relocation Agencies (48–72h SLA)' },
    ],
  },

  moveOutDa: {
    lang: 'da',
    canonicalPath: '/da/istandsaettelse-flyttesyn-koebenhavn',
    alternateDaPath: '/da/istandsaettelse-flyttesyn-koebenhavn',
    alternateEnPath: '/en/move-out-deposit-copenhagen',
    metaTitle: 'Istandsættelse & Flyttesyn København | Få Depositum Tilbage',
    metaDescription:
      'Klargøring før flyttesyn i København fra 6.500 DKK inkl. moms. Spartling af rawlplug-huller, maling, frisk silikone og fotorapport inden nøgleoverdragelse.',
    eyebrow: 'Flyttesyn & Istandsættelse · Storkøbenhavn',
    h1: 'Istandsættelse før Flyttesyn i København — Beskyt Dit Depositum.',
    subcopy:
      'Professionel spartling, plet- eller fuld maling, frisk silikone og opstramning af greb før fraflytningssyn fra 6.500 DKK inkl. moms på 48–72 timer.',
    heroImage: '/images/property-care-renovation.jpg',
    initialOffer: 'move_out',
    priceDkkForSchema: '6500',
    vatIncludedForSchema: true,
    sections: [
      {
        heading: 'Undgå dyre fraflytningsregninger efter syn',
        body: [
          'Ved fraflytningssyn vurderer udlejer vægge, huller efter rawlplugs, mærker og fuger i bad og køkken. Mange lejere mister 20.000–60.000 DKK af deres depositum, fordi småting ikke er udbedret korrekt inden nøgleoverdragelse.',
          'Vi udbedrer opgaverne samlet før dit flyttesyn og afleverer en før/efter-fotorapport som dokumentation.',
        ],
        bullets: [
          'Udtrækning af plugs, spartling, slibning & dækkende maling',
          'Udskiftning af misfarvet eller revnet sanitets-silikone',
          'Justering af skabslåger, greb, lister og småskader',
          'Før/efter-fotorapport klar til flyttesyn',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hvad er inkluderet i startpakken til 6.500 DKK inkl. moms?',
        answer:
          'Op til 60 m² / 1–2 værelser (maks. 8 arbejdstimer til spartling, maling, silikone og justeringer). Større boliger prissættes fast op til 18.000 DKK inkl. moms ud fra dine fotos.',
      },
      {
        question: 'Hvor hurtigt kan I rykke ud før nøgleoverdragelse?',
        answer:
          'Vi sigter mod 48–72 timers responstid i København, Frederiksberg, Nordhavn, Lyngby og Hellerup.',
      },
    ],
    relatedLinks: [
      { href: '/guides/copenhagen-rental-deposit-flyttesyn-checklist', label: 'Guide: Flyttesyn Tjekliste (Lejeloven)' },
      { href: '/da/handyman-koebenhavn', label: 'Indflytningshjælp & Montering' },
      { href: '/areas/frederiksberg-indre-by', label: 'Lokal side: Frederiksberg & Indre By' },
    ],
  },

  officeDa: {
    lang: 'da',
    canonicalPath: '/da/ejendomsservice-erhverv-koebenhavn',
    alternateDaPath: '/da/ejendomsservice-erhverv-koebenhavn',
    alternateEnPath: '/en/office-maintenance-copenhagen',
    metaTitle: 'Ejendomsservice Erhverv København | Månedlig Serviceaftale (ekskl. moms)',
    metaDescription:
      'Pålidelig ejendomsservice til kontorer (10–60 ansatte), privatklinikker og udlejere i København fra 2.900 DKK/md. ekskl. moms. 48-timers SLA & fast tosproget kontakt.',
    eyebrow: 'Ejendomsservice Erhverv · København & Omegn',
    h1: 'Ejendomsservice Erhverv & Kontorvedligeholdelse i København.',
    subcopy:
      'Månedlige serviceaftaler til kontorer (10–60 pers.), privatklinikker og udlejere fra 2.900 DKK/md. ekskl. moms — med 48-timers SLA og én fast kontaktperson.',
    heroImage: '/images/property-care-preventative.jpg',
    initialOffer: 'retainer',
    priceDkkForSchema: '2900',
    vatIncludedForSchema: false,
    sections: [
      {
        heading: 'Skabt til mellemstore kontorer, klinikker & private udlejere',
        body: [
          'Store ejendomsselskaber fokuserer på enorme erhvervsdomiciler, mens mindre kontorer og udlejere med 3–15 lejemål må jagte enkeltstående håndværkere. Med en fast serviceaftale hos Nordic Handyman har du ét samlet sted til både småreparationer, opsætning af mødelokaler og løbende tilsyn.',
          'Alt arbejde faktureres overskueligt på CVR 45009769 ekskl. moms, og autoriseret el/VVS koordineres sømløst ved behov.',
        ],
        bullets: [
          'Basispakke 2.900 DKK/md. ekskl. moms (inkl. 4 timer/md. + kvartalseftersyn)',
          'Vækstpakke 6.900 DKK/md. ekskl. moms (inkl. 10 timer/md. + månedligt tilsyn)',
          'Garanteret 48-timers responstid på indmeldte fejl',
          'AV/skærmopsætning, dørlukkere, belysning, maling & sæsoncheck',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hvad er inkluderet i 2.900 DKK/md. ekskl. moms?',
        answer:
          'Op til 4 faste servicetimer pr. måned, et planlagt kvartalseftersyn og 48-timers SLA på mindre fejl og kontoropsætning. Yderligere timer afregnes til fast partnerpris.',
      },
      {
        question: 'Kan I håndtere både dansk og engelsk for internationale kontorer?',
        answer:
          'Ja. Både kommunikation, billetrapportering og fakturering fungerer flydende på dansk og engelsk.',
      },
    ],
    relatedLinks: [
      { href: '/en/office-maintenance-copenhagen', label: 'English: Boutique Office Maintenance' },
      { href: '/da/istandsaettelse-flyttesyn-koebenhavn', label: 'Flyttesyn for udlejere' },
      { href: '/da/relocation-partnere', label: 'For Relocation-bureauer & HR' },
      { href: '/areas/hellerup-gentofte-lyngby', label: 'Lokal side: Hellerup, Gentofte & Lyngby' },
    ],
  },

  officeEn: {
    lang: 'en',
    canonicalPath: '/en/office-maintenance-copenhagen',
    alternateDaPath: '/da/ejendomsservice-erhverv-koebenhavn',
    alternateEnPath: '/en/office-maintenance-copenhagen',
    metaTitle: 'Office Maintenance & Property Retainer Copenhagen (excl. VAT)',
    metaDescription:
      'Monthly property maintenance retainers for 10–60 person offices, clinics, and private landlords in Copenhagen from 2,900 DKK/mo excl. VAT (ekskl. moms). 48-hour SLA.',
    eyebrow: 'B2B Maintenance Retainers · Greater Copenhagen',
    h1: 'Office Maintenance & Landlord Retainers in Copenhagen.',
    subcopy:
      'Predictable monthly property care for 10–60 person offices, clinics, and multi-unit landlords from 2,900 DKK/mo excl. VAT (ekskl. moms) with a 48-hour repair SLA.',
    heroImage: '/images/property-care-preventative.jpg',
    initialOffer: 'retainer',
    priceDkkForSchema: '2900',
    vatIncludedForSchema: false,
    sections: [
      {
        heading: 'Built for Offices & Landlords Too Small for Enterprise FM Giants',
        body: [
          'Large commercial facilities companies focus on massive towers, leaving 10–60 person offices, dental/private clinics, and landlords with 3–15 apartments stuck chasing unreliable freelancers.',
          'Our monthly retainer covers preventative inspections, 48-hour ticket response, meeting-room AV/whiteboard installs, door hardware repairs, and seamless escalation to licensed autoriseret el & VVS partners.',
        ],
        bullets: [
          'Base Retainer: 2,900 DKK/mo excl. VAT (4 hrs/mo included + quarterly check)',
          'Growth Retainer: 6,900 DKK/mo excl. VAT (10 hrs/mo + monthly inspection)',
          '48-hour response SLA with bilingual English/Danish reporting',
          'Consolidated monthly B2B invoicing under CVR: 45009769',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are retainer prices shown excl. VAT (ekskl. moms)?',
        answer:
          'Yes. B2B retainer tiers (2,900 DKK/mo and 6,900 DKK/mo) are quoted exclusive of 25% Danish VAT for registered businesses and landlords.',
      },
      {
        question: 'Can we upload photos for a quick office walkthrough quote?',
        answer:
          'Yes—photos are optional for monthly retainers, or attach 1–4 photos of your office/clinic/building to receive a tailored monthly tier proposal.',
      },
    ],
    relatedLinks: [
      { href: '/da/ejendomsservice-erhverv-koebenhavn', label: 'Dansk: Ejendomsservice Erhverv' },
      { href: '/en/relocation-partners', label: 'Relocation Agencies & Corporate HR' },
      { href: '/guides/handyman-vs-autoriseret-el-vvs-denmark', label: 'Guide: Autoriseret El & VVS Rules' },
    ],
  },

  areaNordhavn: {
    lang: 'en',
    canonicalPath: '/areas/nordhavn-osterbro',
    alternateDaPath: '/areas/nordhavn-osterbro',
    alternateEnPath: '/areas/nordhavn-osterbro',
    metaTitle: 'Handyman Nordhavn & Østerbro (2150 / 2100) | Concrete Walls & Relocation',
    metaDescription:
      'English & Danish handyman in Nordhavn (2150) and Østerbro (2100). Concrete wall drilling, ceiling lamp hookups, IKEA PAX assembly & flyttesyn prep near UN City.',
    eyebrow: 'Local Hub · 2150 Nordhavn & 2100 Østerbro',
    h1: 'Handyman & Move-Out Care in Nordhavn (2150) & Østerbro (2100).',
    subcopy:
      'Fast bilingual apartment setup and flyttesyn prep tailored to Nordhavn concrete new-builds around Århusgadekvarteret & UN City, and classic Østerbro apartments.',
    heroImage: '/images/nordic-handyman.jpg',
    initialOffer: 'move_in',
    initialPostalCode: '2150',
    priceDkkForSchema: '3900',
    vatIncludedForSchema: true,
    areaServed: ['Nordhavn', 'Østerbro', 'København Ø'],
    sections: [
      {
        heading: 'Built Around 2150 Nordhavn & 2100 Østerbro Housing Stock',
        body: [
          'Modern Nordhavn apartments (Århusgadekvarteret, Sundkaj, Kronløbsøen) feature poured reinforced concrete ceilings and interior load-bearing walls that require SDS hammer drilling and high-load concrete anchors for heavy TVs, PAX securing brackets, and ceiling lighting.',
          'Just minutes away in 2100 Østerbro, historic turn-of-the-century brick apartments often mix brick facades with older timber/plaster interior partitions and strict landlord move-out paint standards. Our crews carry anchors for both substrates on every van.',
        ],
        bullets: [
          'SDS hammer-drilling for concrete ceilings & walls in 2150 Nordhavn',
          'Careful brick/plaster anchoring in classic 2100 Østerbro flats',
          '48–72h scheduling aligned with relocation agencies & UN City move-ins',
          'Move-In Ready from 3,900 DKK incl. VAT · Flyttesyn from 6,500 DKK incl. VAT',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you service apartments near Marmorvej / UN City and CIS in Nordhavn?',
        answer:
          'Yes—2150 Nordhavn and 2100 Østerbro are our highest-frequency service zones, with 48–72 hour turnarounds for move-in setups and move-out refreshes.',
      },
    ],
    relatedLinks: [
      { href: '/en/handyman-copenhagen', label: 'English-Speaking Handyman Overview' },
      { href: '/guides/concrete-walls-ceiling-lamps-copenhagen', label: 'Guide: Concrete Walls & Ceiling Lamps' },
      { href: '/areas/frederiksberg-indre-by', label: 'Area: Frederiksberg & Indre By' },
    ],
    daVariant: {
      eyebrow: 'Lokalguide · 2150 Nordhavn & 2100 Østerbro',
      h1: 'Handyman & Flyttesyn i Nordhavn (2150) & Østerbro (2100).',
      subcopy:
        'Hurtig tosproget montering, indflytning og istandsættelse før flyttesyn — tilpasset Nordhavns hårde betonvægge ved UN City & Århusgadekvarteret samt klassiske Østerbro-lejligheder.',
      sections: [
        {
          heading: 'Bygget til boliger i 2150 Nordhavn & 2100 Østerbro',
          body: [
            'Nybyggeri i Nordhavn (Århusgadekvarteret, Sundkaj, Kronløbsøen) har armerede betonvægge og betonlofter, som kræver professionel SDS-borehammer og kraftige rawlplugs til TV-beslag, PAX-sikring og lamper.',
            'I 2100 Østerbro finder man klassiske murstensejendomme med høje lofter og pudsede skillevægge med strenge krav til fraflytning. Vi medbringer de rigtige beslag til begge bygningstyper i bilen.',
          ],
          bullets: [
            'SDS-slagboring i betonlofter & vægge i 2150 Nordhavn',
            'Skånsom fastgørelse i mursten & puds i klassiske Østerbro-lejligheder',
            '48–72 timers planlægning tilpasset relocation & UN City-tilflytninger',
            'Indflytningsklar fra 3.900 DKK inkl. moms · Flyttesyn fra 6.500 DKK inkl. moms',
          ],
        },
      ],
      faqs: [
        {
          question: 'Dækker I lejligheder omkring Marmorvej / UN City og CIS i Nordhavn?',
          answer:
            'Ja — 2150 Nordhavn og 2100 Østerbro er vores hyppigste serviceområde med 48–72 timers ekspedition på både indflytning og flyttesyn.',
        },
      ],
      relatedLinks: [
        { href: '/da/handyman-koebenhavn', label: 'Handyman København (Indflytning)' },
        { href: '/guides/concrete-walls-ceiling-lamps-copenhagen', label: 'Guide: Betonvægge & Lampeudtag' },
        { href: '/areas/frederiksberg-indre-by', label: 'Bydel: Frederiksberg & Indre By' },
      ],
    },
  },

  areaFrederiksberg: {
    lang: 'en',
    canonicalPath: '/areas/frederiksberg-indre-by',
    alternateDaPath: '/areas/frederiksberg-indre-by',
    alternateEnPath: '/areas/frederiksberg-indre-by',
    metaTitle: 'Handyman Frederiksberg & Indre By (2000 / 1000) | Historic Walls & Flyttesyn',
    metaDescription:
      'Bilingual handyman & flyttesyn prep in Frederiksberg (2000) and Indre By (1000). Hollow-wall mounting, classic timber door/window fixes & deposit-ready patching.',
    eyebrow: 'Local Hub · 2000 Frederiksberg & 1000 Indre By',
    h1: 'Handyman & Flyttesyn Prep in Frederiksberg (2000) & Indre By (1000).',
    subcopy:
      'Specialized care for classic Copenhagen and Frederiksberg apartments: plaster-and-lath walls, high ceilings, timber doors, and strict move-out inspections.',
    heroImage: '/images/property-care-carpentry.jpg',
    initialOffer: 'move_out',
    initialPostalCode: '2000',
    priceDkkForSchema: '6500',
    vatIncludedForSchema: true,
    areaServed: ['Frederiksberg', 'Indre By', 'København K'],
    sections: [
      {
        heading: 'Handling Older Plaster Walls, High Ceilings & Historic Joinery',
        body: [
          'Unlike concrete new-builds, apartments in 2000 Frederiksberg and 1000–1499 Indre By frequently have 3.2m+ ceilings, older lime-plaster or reed-lath walls (pudsvægge / rørmåtte), and solid timber doors that settle seasonally.',
          'Drilling with the wrong plug causes crumbling plaster—so we use cavity anchors, chemical/masonry anchors where needed, and careful surface patching that blends cleanly during move-out flyttesyn.',
        ],
        bullets: [
          'Safe heavy mounting on older Frederiksberg & Indre By plaster/brick walls',
          'High-ladder ceiling lamp & stucco-safe curtain track installation',
          'Clean spackle patching & sheen-matched wall touch-ups for flyttesyn',
          'Boutique office & clinic retainers near Strøget & Frederiksberg Allé',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can you bring tall ladders for 3.5m+ ceilings in Indre By & Frederiksberg?',
        answer:
          'Yes. Just mention high ceilings or attach a quick photo of the room so we bring full-height ladders on the visit.',
      },
    ],
    relatedLinks: [
      { href: '/en/move-out-deposit-copenhagen', label: 'Move-Out Deposit Refresh Package' },
      { href: '/guides/copenhagen-rental-deposit-flyttesyn-checklist', label: 'Guide: Flyttesyn Deposit Checklist' },
      { href: '/areas/nordhavn-osterbro', label: 'Area: Nordhavn & Østerbro' },
    ],
    daVariant: {
      eyebrow: 'Lokalguide · 2000 Frederiksberg & 1000 Indre By',
      h1: 'Handyman & Flyttesyn på Frederiksberg (2000) & Indre By (1000).',
      subcopy:
        'Skånsom montering og istandsættelse i ældre herskabslejligheder med pudsvægge, højt til loftet, trækarme og grundige fraflytningssyn.',
      sections: [
        {
          heading: 'Pudsvægge, høje lofter og klassisk snedkeri',
          body: [
            'I modsætning til betonbyggeri har ældre lejligheder på Frederiksberg (2000) og i Indre By (1000–1499) ofte 3,2m+ loftshøjde, kalkpuds på rørvæv (pudsvægge) og massive fyldningsdøre.',
            'Forkerte rawlplugs får pudsen til at smuldre — vi benytter hulrums- og specialankre, høje stiger til lampeudtag og pæn spartling + pletmaling før flyttesyn.',
          ],
          bullets: [
            'Sikker ophængning på puds- og murstensvægge på Frederiksberg & i Indre By',
            'Stigearbejde til høje lofter, stuk-skånsomme gardinskinner & pendler',
            'Pæn udbedring af huller og malerpletter til godkendt flyttesyn',
            'Serviceaftaler til kontorer & klinikker omkring Strøget & Frederiksberg Allé',
          ],
        },
      ],
      faqs: [
        {
          question: 'Medbringer I høje stiger til 3,5m+ lofter i Indre By & Frederiksberg?',
          answer:
            'Ja. Nævn blot loftshøjden eller vedhæft et foto i Photo-to-Quote, så medbringer holdet den rette stige ved første besøg.',
        },
      ],
      relatedLinks: [
        { href: '/da/istandsaettelse-flyttesyn-koebenhavn', label: 'Istandsættelse & Flyttesyn Pakke' },
        { href: '/guides/copenhagen-rental-deposit-flyttesyn-checklist', label: 'Guide: Flyttesyn & Depositum' },
        { href: '/areas/nordhavn-osterbro', label: 'Bydel: Nordhavn & Østerbro' },
      ],
    },
  },

  areaHellerup: {
    lang: 'en',
    canonicalPath: '/areas/hellerup-gentofte-lyngby',
    alternateDaPath: '/areas/hellerup-gentofte-lyngby',
    alternateEnPath: '/areas/hellerup-gentofte-lyngby',
    metaTitle: 'Handyman Hellerup, Gentofte & Lyngby (2900 / 2820 / 2800) | Villas & Offices',
    metaDescription:
      'Bilingual handyman, villa maintenance, move-in assembly & office retainers in Hellerup (2900), Gentofte (2820), and Kongens Lyngby (2800). Fixed prices & 48h SLA.',
    eyebrow: 'Local Hub · 2900 Hellerup, 2820 Gentofte & 2800 Lyngby',
    h1: 'Handyman & Property Retainers in Hellerup, Gentofte & Lyngby.',
    subcopy:
      'Supporting expat family homes, private landlords, and biotech/tech-corridor offices across 2900 Hellerup, 2820 Gentofte, and 2800 Kongens Lyngby.',
    heroImage: '/images/ejendomspleje-new.jpg',
    initialOffer: 'move_in',
    initialPostalCode: '2900',
    priceDkkForSchema: '3900',
    vatIncludedForSchema: true,
    areaServed: ['Hellerup', 'Gentofte', 'Kongens Lyngby', 'Charlottenlund'],
    sections: [
      {
        heading: 'From Expat Family Villas in Hellerup to Offices Near Lyngby',
        body: [
          'Families relocating into multi-level townhouses and villas in Hellerup, Charlottenlund, and Gentofte typically need whole-home mounting, multiple wardrobe assemblies, stair safety gates, and exterior garden/deck upkeep.',
          'Meanwhile, 10–60 person offices and clinics along the Lyngby and Strandvejen corridor use our monthly maintenance retainers (from 2,900 DKK/mo excl. VAT) for fast 48-hour ticket turnaround without full-time facility overhead.',
        ],
        bullets: [
          'Multi-room villa Move-In Ready setups (custom scoped up to 7,500 DKK+ incl. VAT)',
          'Seasonal exterior wood care, gutters & terrace maintenance',
          'Monthly B2B office & clinic retainers (2,900–6,900 DKK/mo excl. VAT)',
          'Seamless escalation to licensed autoriseret el & VVS partners',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do you handle larger villas with multiple bedrooms and wardrobes?',
        answer:
          'Upload 1–4 photos and list the approximate room/wardrobe count. We respect our 3,900 DKK base cap transparently and give you an exact fixed price for the full villa setup within 15 minutes.',
      },
    ],
    relatedLinks: [
      { href: '/en/office-maintenance-copenhagen', label: 'Monthly Office & Landlord Retainers' },
      { href: '/en/relocation-partners', label: 'Relocation Partner Program' },
      { href: '/areas/valby-carlsberg-byen-vesterbro', label: 'Area: Carlsberg Byen, Vesterbro & Valby' },
    ],
    daVariant: {
      eyebrow: 'Lokalguide · 2900 Hellerup, 2820 Gentofte & 2800 Lyngby',
      h1: 'Handyman & Ejendomsservice i Hellerup, Gentofte & Lyngby.',
      subcopy:
        'Fast støtte til villafamilier, private udlejere og virksomheder i biotech/life-science korridoren i 2900 Hellerup, 2820 Gentofte og 2800 Kgs. Lyngby.',
      sections: [
        {
          heading: 'Fra expat-villaer i Hellerup til kontorer omkring Lyngby',
          body: [
            'Familier i rækkehuse og villaer i Hellerup, Charlottenlund og Gentofte har typisk brug for komplet ophængning, samling af flere garderobeskabe samt udendørs træ- og havevedligehold (berettiget til Servicefradrag).',
            'Samtidig benytter mindre kontorer og klinikker langs Strandvejen og Lyngby-korridoren vores faste serviceaftaler (fra 2.900 DKK/md. ekskl. moms) med 48 timers SLA.',
          ],
          bullets: [
            'Samlede indflytningspakker til villaer (skræddersyet fast pris op til 7.500 DKK+ inkl. moms)',
            'Udendørs træpleje, tagrender & terrassevedligeholdelse',
            'Månedlige B2B kontor- og udlejeraftaler (2.900–6.900 DKK/md. ekskl. moms)',
            'Smidig koordinering med autoriseret el- og VVS-partner',
          ],
        },
      ],
      faqs: [
        {
          question: 'Hvordan prissætter I større villaer med mange rum og garderobeskabe?',
          answer:
            'Upload 1–4 fotos og oplys ca. antal rum/skabe. Vi holder startpakkens 3.900 DKK-grænse gennemsigtig og sender en eksakt samlet fastpris inden for 15 minutter.',
        },
      ],
      relatedLinks: [
        { href: '/da/ejendomsservice-erhverv-koebenhavn', label: 'Månedlig Kontor- & Udlejeraftale' },
        { href: '/da/relocation-partnere', label: 'Relocation Partnerprogram' },
        { href: '/areas/valby-carlsberg-byen-vesterbro', label: 'Bydel: Carlsberg Byen, Vesterbro & Valby' },
      ],
    },
  },

  areaCarlsberg: {
    lang: 'en',
    canonicalPath: '/areas/valby-carlsberg-byen-vesterbro',
    alternateDaPath: '/areas/valby-carlsberg-byen-vesterbro',
    alternateEnPath: '/areas/valby-carlsberg-byen-vesterbro',
    metaTitle: 'Handyman Carlsberg Byen, Vesterbro & Valby (1799 / 1600 / 2500)',
    metaDescription:
      'English & Danish handyman in Carlsberg Byen (1799), Vesterbro, and Valby (2500). Concrete high-rise mounting, IKEA assembly, and deposit-back flyttesyn prep.',
    eyebrow: 'Local Hub · 1799 Carlsberg Byen, Vesterbro & 2500 Valby',
    h1: 'Handyman & Move-Out Prep in Carlsberg Byen, Vesterbro & Valby.',
    subcopy:
      'Fast bilingual apartment setup and flyttesyn prep across Carlsberg Byen concrete towers, classic Vesterbro flats, and Valby family rentals.',
    heroImage: '/images/moving.webp',
    initialOffer: 'move_in',
    initialPostalCode: '1799',
    priceDkkForSchema: '3900',
    vatIncludedForSchema: true,
    areaServed: ['Carlsberg Byen', 'Vesterbro', 'Valby'],
    sections: [
      {
        heading: 'Tower Concrete in Carlsberg Byen & Classic Flats in Vesterbro',
        body: [
          'Carlsberg Byen high-rises share the same dense concrete slabs and bare ceiling lampeudtag boxes found in Nordhavn—whereas nearby Vesterbro & Valby apartments feature older timber floors, radiator covers, and strict cooperative/rental move-out standards.',
          'Our teams handle both with fixed pricing, English/Danish reporting, and fast 48–72 hour scheduling.',
        ],
        bullets: [
          'Concrete drilling & heavy curtain/TV mounting in Carlsberg Byen towers',
          'Clean rawlplug patching & bathroom silicone refresh for Vesterbro flyttesyn',
          'Move-In Ready from 3,900 DKK incl. VAT · Move-Out from 6,500 DKK incl. VAT',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is parking/stair access factored into fixed quotes in Vesterbro & Carlsberg Byen?',
        answer:
          'Yes. Greater Copenhagen call-out is included in your quoted fixed price—no hidden zone or stair surcharges after arrival.',
      },
    ],
    relatedLinks: [
      { href: '/en/handyman-copenhagen', label: 'Move-In Ready Setup' },
      { href: '/en/move-out-deposit-copenhagen', label: 'Move-Out Deposit Refresh' },
      { href: '/areas/nordhavn-osterbro', label: 'Area: Nordhavn & Østerbro' },
    ],
    daVariant: {
      eyebrow: 'Lokalguide · 1799 Carlsberg Byen, Vesterbro & 2500 Valby',
      h1: 'Handyman & Flyttesyn i Carlsberg Byen, Vesterbro & Valby.',
      subcopy:
        'Hurtig tosproget indflytning og flyttesynsklargøring til højhuse i Carlsberg Byen, klassiske Vesterbro-lejligheder og familieboliger i Valby.',
      sections: [
        {
          heading: 'Højhusbeton i Carlsberg Byen & klassiske lejligheder på Vesterbro',
          body: [
            'Tårnene i Carlsberg Byen har de samme hårde betondæk og nøgne lampeudtag som Nordhavn — mens Vesterbro og Valby rummer ældre trægulve, radiatorskjulere og strenge andels-/udlejersyn.',
            'Vores hold løser begge dele til fast aftalt pris inden for 48–72 timer — på både dansk og engelsk.',
          ],
          bullets: [
            'Betonboring & sikker opsætning af TV og gardiner i Carlsberg Byen',
            'Spartling af plugs, pletmaling & vådrumssilikone til Vesterbro-flyttesyn',
            'Indflytningsklar fra 3.900 DKK inkl. moms · Flyttesyn fra 6.500 DKK inkl. moms',
          ],
        },
      ],
      faqs: [
        {
          question: 'Indgår parkering og trappeopgang i fastprisen på Vesterbro & i Carlsberg Byen?',
          answer:
            'Ja. Kørsel i Storkøbenhavn er indregnet i den faste pris — ingen uventede p- eller etagetillæg bagefter.',
        },
      ],
      relatedLinks: [
        { href: '/da/handyman-koebenhavn', label: 'Indflytningsklar Pakke' },
        { href: '/da/istandsaettelse-flyttesyn-koebenhavn', label: 'Flyttesyn & Istandsættelse' },
        { href: '/areas/nordhavn-osterbro', label: 'Bydel: Nordhavn & Østerbro' },
      ],
    },
  },
};
