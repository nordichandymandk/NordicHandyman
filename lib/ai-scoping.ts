import { z } from 'zod';
import {
  formatVatLabel,
  getOfferDefinition,
  isGreaterCopenhagenPostalCode,
  type BillingMode,
  type Language,
  type OfferType,
} from '@/lib/offers';
import type { ValidatedPhoto } from '@/lib/validation/intake';

export const scopingTaskSchema = z.object({
  task: z.string().min(1),
  trade: z.enum([
    'multi_trade',
    'carpentry',
    'painting',
    'cleaning',
    'authorized_el',
    'authorized_vvs',
  ]),
  estimatedHours: z.number().nonnegative().max(120),
  notes: z.string().default(''),
});

export const aiScopingOutputSchema = z.object({
  taskBreakdown: z.array(scopingTaskSchema).min(1).max(12),
  estimatedHours: z.number().positive().max(200),
  estimatedMaterialsDkk: z.number().nonnegative().max(100000),
  suggestedPriceMinDkk: z.number().positive().max(250000),
  suggestedPriceMaxDkk: z.number().positive().max(250000),
  recommendedFixedPriceDkk: z.number().positive().max(250000),
  requiresAuthorizedEl: z.boolean(),
  requiresAuthorizedVvs: z.boolean(),
  complianceFlags: z.array(z.string()),
  draftQuoteDa: z.string().min(20),
  draftQuoteEn: z.string().min(20),
});

export interface PrivateScopingBrief extends z.infer<typeof aiScopingOutputSchema> {
  provider: 'anthropic' | 'gemini' | 'deterministic';
  estimatedLaborDkk: number;
  estimatedTransportDkk: number;
  servicefradragEligible: boolean;
  servicefradragNote: string;
  targetSubcontractorPayoutDkk: number;
  estimatedGrossMarginDkk: number;
  estimatedGrossMarginPct: number;
}

const ELECTRICAL_PATTERNS: RegExp[] = [
  /\beltavle\b/i,
  /\bsikringsskab\b/i,
  /\bgruppeafbryder\b/i,
  /\bhpf?i\b/i,
  /\bstikkontakt/i,
  /\bafbryder\b/i,
  /\bindbygningsspot/i,
  /\bfast\s+installation/i,
  /\bledningsf[øo]ring/i,
  /\b230\s*v\b/i,
  /\b400\s*v\b/i,
  /\bkomfur/i,
  /\binduktions?kogeplade/i,
  /\bladestander\b/i,
  /\bev\s*charger\b/i,
  /\bbreaker\b/i,
  /\bfuse\s*box\b/i,
  /\bhardwir(e|ed|ing)\b/i,
  /\brecessed\s*(light|spot)/i,
  /\bnew\s*(outlet|socket|circuit|wiring)\b/i,
  /\belektrisk\s*gulvvarme/i,
];

const VVS_PATTERNS: RegExp[] = [
  /\bfjernvarme\b/i,
  /\bfaldstamme\b/i,
  /\bvandr[øo]r\b/i,
  /\bstopventil\b/i,
  /\bcentralvarme\b/i,
  /\bradiatorventil\b/i,
  /\bgas(fyr|komfur|ledning)?\b/i,
  /\bkloak\b/i,
  /\bafl[øo]b\b/i,
  /\bvandskade\b/i,
  /\bv[åa]drums?membran\b/i,
  /\bgulvvarme\b/i,
  /\bconcealed\s*pipe/i,
  /\bwater\s*(main|pipe|heater|line)\b/i,
  /\bdrain(age)?\s*(pipe|line)\b/i,
  /\bsewer\b/i,
  /\bboiler\b/i,
  /\bplumbing\s*rerout/i,
  /\btoilet\s*install/i,
];

const LARGE_VOLUME_PATTERNS: RegExp[] = [
  /\b([5-9]|1\d|2\d)\s*(pax|wardrobes?|skabe|garderober|curtain|gardiner|rooms?|værelser)\b/i,
  /\b(1[0-9]{2}|[2-9][0-9]{2})\s*(m2|kvm|sqm)\b/i,
  /\bhele\s*(lejligheden|huset|villaen)\b/i,
  /\bentire\s*(apartment|house|villa)\b/i,
];

const SERVICEFRADRAG_PATTERNS: RegExp[] = [
  /\bhave(arbejde|pleje)?\b/i,
  /\bgarden(ing)?\b/i,
  /\blawn\b/i,
  /\bgræs/i,
  /\bhæk\b/i,
  /\bhedge\b/i,
  /\bterrasse\b/i,
  /\bterrace\b/i,
  /\bpaving\b/i,
  /\bbelægning\b/i,
  /\btagrende\b/i,
  /\bgutter\b/i,
  /\btyveri?alarm\b/i,
  /\bburglar\s*alarm\b/i,
  /\bhvidevare/i,
  /\bappliance\s*repair/i,
  /\bvaskemaskine\b/i,
  /\bopvaskemaskine\b/i,
];

export function detectComplianceGuardrails(text: string): {
  requiresAuthorizedEl: boolean;
  requiresAuthorizedVvs: boolean;
  exceedsBaseTierCap: boolean;
  servicefradragEligible: boolean;
  complianceFlags: string[];
} {
  const requiresAuthorizedEl = ELECTRICAL_PATTERNS.some((rx) => rx.test(text));
  const requiresAuthorizedVvs = VVS_PATTERNS.some((rx) => rx.test(text));
  const exceedsBaseTierCap = LARGE_VOLUME_PATTERNS.some((rx) => rx.test(text));
  const servicefradragEligible = SERVICEFRADRAG_PATTERNS.some((rx) => rx.test(text));
  const complianceFlags: string[] = [];

  if (requiresAuthorizedEl) {
    complianceFlags.push(
      'DANISH_COMPLIANCE_EL: Potential fixed electrical work detected — route via partnered autoriseret el-installatør (Sikkerhedsstyrelsen).'
    );
  }
  if (requiresAuthorizedVvs) {
    complianceFlags.push(
      'DANISH_COMPLIANCE_VVS: Potential pressurized water, drainage, heating, or gas work detected — route via partnered autoriseret VVS-installatør.'
    );
  }
  if (exceedsBaseTierCap) {
    complianceFlags.push(
      'SCOPE_CAP_WARNING: Volume/area appears to exceed base tier cap (4h/6 items or 60 m²) — verify multi-day/custom pricing before confirming.'
    );
  }

  return {
    requiresAuthorizedEl,
    requiresAuthorizedVvs,
    exceedsBaseTierCap,
    servicefradragEligible,
    complianceFlags,
  };
}

function finalizeBrief(
  raw: z.infer<typeof aiScopingOutputSchema>,
  provider: PrivateScopingBrief['provider'],
  description: string,
  offerType: OfferType
): PrivateScopingBrief {
  const offer = getOfferDefinition(offerType);
  const keywordGuardrails = detectComplianceGuardrails(description);
  const requiresAuthorizedEl =
    raw.requiresAuthorizedEl || keywordGuardrails.requiresAuthorizedEl;
  const requiresAuthorizedVvs =
    raw.requiresAuthorizedVvs || keywordGuardrails.requiresAuthorizedVvs;

  const mergedFlags = Array.from(
    new Set([...raw.complianceFlags, ...keywordGuardrails.complianceFlags])
  );

  const recommended = Math.round(raw.recommendedFixedPriceDkk / 50) * 50;
  const estimatedTransportDkk = offerType === 'retainer' ? 0 : 350;
  const materials = Math.min(raw.estimatedMaterialsDkk, Math.max(0, recommended - estimatedTransportDkk - 500));
  const estimatedLaborDkk = Math.max(0, recommended - materials - estimatedTransportDkk);
  const targetPayout = Math.round((recommended * (1 - offer.targetMarginRatio)) / 50) * 50;
  const grossMarginDkk = Math.max(0, recommended - targetPayout);
  const grossMarginPct = recommended > 0 ? Math.round((grossMarginDkk / recommended) * 100) : 0;

  const servicefradragNote = keywordGuardrails.servicefradragEligible
    ? 'SKAT 2026 Servicefradrag eligible task detected (up to 18,300 DKK/adult on arbejdsløn inkl. moms; ~26% tax value).'
    : 'Not eligible for Servicefradrag (general indoor assembly/painting is excluded under SKAT rules); labor/materials split still itemized on invoice.';

  return {
    ...raw,
    recommendedFixedPriceDkk: recommended,
    estimatedLaborDkk,
    estimatedTransportDkk,
    servicefradragEligible: keywordGuardrails.servicefradragEligible,
    servicefradragNote,
    requiresAuthorizedEl,
    requiresAuthorizedVvs,
    complianceFlags: mergedFlags,
    provider,
    targetSubcontractorPayoutDkk: targetPayout,
    estimatedGrossMarginDkk: grossMarginDkk,
    estimatedGrossMarginPct: grossMarginPct,
  };
}

function buildDeterministicBrief(params: {
  offerType: OfferType;
  postalCode: string;
  language: Language;
  billingMode: BillingMode;
  partnerCode: string;
  contactName: string;
  description: string;
  photoCount: number;
}): PrivateScopingBrief {
  const offer = getOfferDefinition(params.offerType);
  const guardrails = detectComplianceGuardrails(params.description);
  const inZone = isGreaterCopenhagenPostalCode(params.postalCode);
  const vatTreatment = params.billingMode === 'b2b_ekskl_moms' ? 'ekskl_moms' : 'inkl_moms';
  const vatLabelDa = formatVatLabel(vatTreatment, 'da');
  const vatLabelEn = formatVatLabel(vatTreatment, 'en');

  const lower = params.description.toLowerCase();
  const tasks: z.infer<typeof scopingTaskSchema>[] = [];

  if (params.offerType === 'move_in') {
    tasks.push(
      {
        task: 'Mounting & hardware installation (TV, art, curtain rails)',
        trade: 'multi_trade',
        estimatedHours: guardrails.exceedsBaseTierCap ? 4.5 : 2.5,
        notes: 'Verify wall substrate (concrete vs drywall) from photos.',
      },
      {
        task: 'Furniture/wardrobe assembly & lighting connection',
        trade: 'carpentry',
        estimatedHours: guardrails.exceedsBaseTierCap ? 5.0 : 2.0,
        notes: 'Base tier capped at 4h / 6 tasks; escalate to extended package if larger.',
      }
    );
  } else if (params.offerType === 'move_out') {
    tasks.push(
      {
        task: 'Wall patching, sanding & touch-up / room painting',
        trade: 'painting',
        estimatedHours: guardrails.exceedsBaseTierCap ? 10.0 : 5.5,
        notes: 'Base tier covers up to 60 m² / 8h; adjust for larger apartments.',
      },
      {
        task: 'Bathroom silicone/grout refresh & fixture tightening',
        trade: 'multi_trade',
        estimatedHours: 2.5,
        notes: 'Deliver before/after photo documentation for flyttesyn.',
      }
    );
  } else if (params.offerType === 'retainer') {
    tasks.push({
      task: 'Monthly preventative inspection & 48h ticket repairs',
      trade: 'multi_trade',
      estimatedHours: 4.0,
      notes: 'Base retainer includes 4h/month; Growth includes 10h/month.',
    });
  } else {
    tasks.push({
      task: 'Photo-scoped property maintenance & execution',
      trade: guardrails.requiresAuthorizedEl
        ? 'authorized_el'
        : guardrails.requiresAuthorizedVvs
        ? 'authorized_vvs'
        : 'multi_trade',
      estimatedHours: 3.0,
      notes: 'Scope based on submitted description and photos.',
    });
  }

  if (guardrails.requiresAuthorizedEl) {
    tasks.push({
      task: 'Licensed electrical inspection / fixed installation check',
      trade: 'authorized_el',
      estimatedHours: 1.5,
      notes: 'Must be executed by partnered autoriseret el-installatør.',
    });
  }
  if (guardrails.requiresAuthorizedVvs) {
    tasks.push({
      task: 'Licensed VVS plumbing / heating check',
      trade: 'authorized_vvs',
      estimatedHours: 1.5,
      notes: 'Must be executed by partnered autoriseret VVS-installatør.',
    });
  }

  if (/paint|mal(e|ing)|spartl/i.test(lower) && params.offerType === 'custom') {
    tasks.push({
      task: 'Surface preparation & painting finish',
      trade: 'painting',
      estimatedHours: 2.5,
      notes: 'Includes masking and paint materials.',
    });
  }

  const totalHours = tasks.reduce((sum, item) => sum + item.estimatedHours, 0);
  const materialsDkk =
    params.offerType === 'move_out' ? 1200 : params.offerType === 'move_in' ? 450 : 350;

  let recommended = offer.defaultRecommendedDkk;
  if (guardrails.exceedsBaseTierCap) {
    recommended = Math.round(offer.priceMaxDkk * 0.9);
  }
  if (guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs) {
    recommended = Math.min(offer.priceMaxDkk, recommended + 1200);
  }
  if (!inZone) {
    recommended += 600;
  }

  // Convert display baseline if B2B ekskl. moms is selected on a B2C-listed offer
  if (offer.vatTreatment === 'inkl_moms' && vatTreatment === 'ekskl_moms') {
    recommended = Math.round((recommended / 1.25) / 50) * 50;
  }

  const zoneNoteDa = inZone
    ? `postnummer ${params.postalCode} (Storkøbenhavn)`
    : `postnummer ${params.postalCode} (inkl. kørselstillæg)`;
  const zoneNoteEn = inZone
    ? `postal code ${params.postalCode} (Greater Copenhagen)`
    : `postal code ${params.postalCode} (includes out-of-zone travel)`;

  const authSuffixDa =
    guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs
      ? ' Bemærk: Opgaven indeholder dele, der kræver autoriseret el/VVS-partner, hvilket koordineres direkte.'
      : '';
  const authSuffixEn =
    guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs
      ? ' Note: Your scope includes work requiring a licensed Danish autoriseret el/VVS partner, which we coordinate directly.'
      : '';

  const partnerSuffixDa = params.partnerCode
    ? ` (Relocation partnerkode registreret: ${params.partnerCode})`
    : '';
  const partnerSuffixEn = params.partnerCode
    ? ` (Relocation partner code noted: ${params.partnerCode})`
    : '';

  const greetingName = params.contactName || 'kunde';

  const transportDkk = params.offerType === 'retainer' ? 0 : 350;
  const laborEstimateDkk = Math.max(0, recommended - materialsDkk - transportDkk);
  const servicefradragNoteDa = guardrails.servicefradragEligible
    ? 'Bemærk: Dele af opgaven kan være berettiget til Servicefradrag (op til 18.300 DKK/voksen i 2026) på arbejdsløn inkl. moms.'
    : 'Bemærk: Almindelig indendørs maling og møbelsamling er ikke omfattet af SKAT Servicefradrag, men arbejdsløn og materialer opdeles stadig særskilt på fakturaen.';
  const servicefradragNoteEn = guardrails.servicefradragEligible
    ? 'Note: Qualifying garden/terrace/appliance/alarm labor may be eligible for Danish 2026 Servicefradrag (up to 18,300 DKK/adult on arbejdsløn inkl. moms).'
    : 'Note: Standard indoor painting and furniture assembly are excluded from SKAT Servicefradrag, though labor and materials are still itemized separately on your invoice.';

  const draftQuoteDa = [
    `Hej ${greetingName},`,
    '',
    `Tak for din henvendelse og de ${params.photoCount} vedhæftede fotos for ${offer.da.name} i ${zoneNoteDa}.${partnerSuffixDa}`,
    `Afgrænsning: ${offer.da.scopeCap}`,
    `Baseret på din beskrivelse foreslår vi en fast pris på ${recommended.toLocaleString(
      'da-DK'
    )} DKK ${vatLabelDa}${
      offer.billingUnit === 'monthly' ? '/md.' : ''
    } (vejledende opdeling: arbejdsløn ${laborEstimateDkk.toLocaleString(
      'da-DK'
    )} DKK / materialer ${materialsDkk.toLocaleString(
      'da-DK'
    )} DKK / kørsel ${transportDkk.toLocaleString(
      'da-DK'
    )} DKK) med udførelse inden for 48–72 timer (estimat ca. ${totalHours} timer).${authSuffixDa}`,
    servicefradragNoteDa,
    '',
    'Svar blot på denne besked for at bekræfte foretrukket dato, så booker vi vores tosprogede team.',
    '',
    'Med venlig hilsen,',
    'Nordic Handyman (CVR: 45009769)',
  ].join('\n');

  const draftQuoteEn = [
    `Hi ${params.contactName || 'there'},`,
    '',
    `Thank you for your request and ${params.photoCount} photo(s) for ${offer.en.name} in ${zoneNoteEn}.${partnerSuffixEn}`,
    `Scope boundary: ${offer.en.scopeCap}`,
    `Based on your notes, our recommended fixed price is ${recommended.toLocaleString(
      'en-US'
    )} DKK ${vatLabelEn}${
      offer.billingUnit === 'monthly' ? '/month' : ''
    } (SKAT split: labor ${laborEstimateDkk.toLocaleString(
      'en-US'
    )} DKK / materials ${materialsDkk.toLocaleString(
      'en-US'
    )} DKK / transport ${transportDkk.toLocaleString(
      'en-US'
    )} DKK) with bilingual execution within 48–72 hours (estimated ~${totalHours} hours).${authSuffixEn}`,
    servicefradragNoteEn,
    '',
    'Simply reply with your preferred window and we will lock in your slot.',
    '',
    'Best regards,',
    'Nordic Handyman (CVR: 45009769)',
  ].join('\n');

  const raw: z.infer<typeof aiScopingOutputSchema> = {
    taskBreakdown: tasks,
    estimatedHours: totalHours,
    estimatedMaterialsDkk: materialsDkk,
    suggestedPriceMinDkk: offer.priceMinDkk,
    suggestedPriceMaxDkk: offer.priceMaxDkk,
    recommendedFixedPriceDkk: recommended,
    requiresAuthorizedEl: guardrails.requiresAuthorizedEl,
    requiresAuthorizedVvs: guardrails.requiresAuthorizedVvs,
    complianceFlags: [
      ...guardrails.complianceFlags,
      ...(inZone ? [] : [`OUT_OF_ZONE: Postal code ${params.postalCode} outside 1000-3699.`]),
    ],
    draftQuoteDa,
    draftQuoteEn,
  };

  return finalizeBrief(raw, 'deterministic', params.description, params.offerType);
}

function buildScopingPrompt(params: {
  offerType: OfferType;
  postalCode: string;
  billingMode: BillingMode;
  partnerCode: string;
  description: string;
  contactName: string;
}): string {
  const offer = getOfferDefinition(params.offerType);
  const vatLabel =
    params.billingMode === 'b2b_ekskl_moms'
      ? 'excl. VAT (ekskl. moms)'
      : 'incl. 25% Danish VAT (inkl. moms)';

  return [
    'You are the internal operations estimator for Nordic Handyman in Greater Copenhagen (CVR: 45009769).',
    'Inspect the customer notes and attached photos and return ONLY valid JSON matching the exact schema below.',
    '',
    `Selected offer: ${offer.id} (${offer.en.name}, typical band ${offer.priceMinDkk}-${offer.priceMaxDkk} DKK ${offer.billingUnit})`,
    `Scope cap rule: ${offer.en.scopeCap}`,
    `Billing VAT mode: ${vatLabel}`,
    params.partnerCode ? `Partner referral code: ${params.partnerCode}` : '',
    `Postal code: ${params.postalCode}`,
    `Customer name: ${params.contactName}`,
    `Customer note: ${params.description}`,
    '',
    'Pricing & Danish Compliance Guardrails:',
    '- Protect 35-45% gross margin. If photos/notes exceed the base tier cap (e.g., >4h, >6 items, many wardrobes, >60 m²), price accordingly above the base tier.',
    '- Always label prices explicitly with "inkl. moms" (DA) / "incl. VAT (inkl. moms)" (EN) for consumer jobs, or "ekskl. moms" (DA) / "excl. VAT (ekskl. moms)" (EN) for B2B.',
    '- Set requiresAuthorizedEl=true if photos/notes suggest fixed electrical installation, fusebox/eltavle, new wiring/outlets, wet-zone electrical, EV charger, or recessed spots.',
    '- Set requiresAuthorizedVvs=true if photos/notes suggest concealed plumbing, pressurized water pipes, drainage/kloak, district heating/fjernvarme, gas, or wetroom membrane.',
    '- Write polite, ready-to-send fixed-price quotes in BOTH Danish (draftQuoteDa) and English (draftQuoteEn).',
    '',
    'Required JSON shape:',
    '{"taskBreakdown":[{"task":"string","trade":"multi_trade|carpentry|painting|cleaning|authorized_el|authorized_vvs","estimatedHours":number,"notes":"string"}],"estimatedHours":number,"estimatedMaterialsDkk":number,"suggestedPriceMinDkk":number,"suggestedPriceMaxDkk":number,"recommendedFixedPriceDkk":number,"requiresAuthorizedEl":boolean,"requiresAuthorizedVvs":boolean,"complianceFlags":["string"],"draftQuoteDa":"string","draftQuoteEn":"string"}',
  ]
    .filter(Boolean)
    .join('\n');
}

function extractJsonObject(text: string): unknown {
  const fenced = text.match(/```json\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1] : text;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('No JSON object found in model output');
  }
  return JSON.parse(candidate.slice(start, end + 1));
}

async function runAnthropicScoping(
  apiKey: string,
  prompt: string,
  photos: ValidatedPhoto[]
): Promise<z.infer<typeof aiScopingOutputSchema>> {
  const supportedPhotos = photos.filter((p) => p.mimeType !== 'image/heic');
  const contentBlocks = [
    ...supportedPhotos.map((photo) => ({
      type: 'image' as const,
      source: {
        type: 'base64' as const,
        media_type: photo.mimeType as 'image/jpeg' | 'image/png' | 'image/webp',
        data: photo.bytes.toString('base64'),
      },
    })),
    { type: 'text' as const, text: prompt },
  ];

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_SCOPING_MODEL || 'claude-sonnet-4-20250514',
      max_tokens: 1400,
      messages: [{ role: 'user', content: contentBlocks }],
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.status}`);
  }

  const payload = (await response.json()) as {
    content?: Array<{ type: string; text?: string }>;
  };
  const textBlock = payload.content?.find((c) => c.type === 'text')?.text || '';
  return aiScopingOutputSchema.parse(extractJsonObject(textBlock));
}

async function runGeminiScoping(
  apiKey: string,
  prompt: string,
  photos: ValidatedPhoto[]
): Promise<z.infer<typeof aiScopingOutputSchema>> {
  const model = process.env.GEMINI_SCOPING_MODEL || 'gemini-2.5-flash';
  const parts = [
    ...photos.map((photo) => ({
      inlineData: {
        mimeType: photo.mimeType,
        data: photo.bytes.toString('base64'),
      },
    })),
    { text: prompt },
  ];

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API error: ${response.status}`);
  }

  const payload = (await response.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = payload.candidates?.[0]?.content?.parts?.[0]?.text || '';
  return aiScopingOutputSchema.parse(extractJsonObject(text));
}

export async function runPrivateAiScoping(params: {
  offerType: OfferType;
  postalCode: string;
  language: Language;
  billingMode: BillingMode;
  partnerCode: string;
  contactName: string;
  description: string;
  photos: ValidatedPhoto[];
}): Promise<PrivateScopingBrief> {
  const prompt = buildScopingPrompt(params);
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (anthropicKey) {
    try {
      const parsed = await runAnthropicScoping(anthropicKey, prompt, params.photos);
      return finalizeBrief(parsed, 'anthropic', params.description, params.offerType);
    } catch (err) {
      console.warn('Anthropic scoping failed, falling back:', err);
    }
  }

  if (geminiKey) {
    try {
      const parsed = await runGeminiScoping(geminiKey, prompt, params.photos);
      return finalizeBrief(parsed, 'gemini', params.description, params.offerType);
    } catch (err) {
      console.warn('Gemini scoping failed, falling back:', err);
    }
  }

  return buildDeterministicBrief({
    offerType: params.offerType,
    postalCode: params.postalCode,
    language: params.language,
    billingMode: params.billingMode,
    partnerCode: params.partnerCode,
    contactName: params.contactName,
    description: params.description,
    photoCount: params.photos.length,
  });
}
