import { z } from 'zod';
import {
  getOfferDefinition,
  isGreaterCopenhagenPostalCode,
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

export function detectComplianceGuardrails(text: string): {
  requiresAuthorizedEl: boolean;
  requiresAuthorizedVvs: boolean;
  complianceFlags: string[];
} {
  const requiresAuthorizedEl = ELECTRICAL_PATTERNS.some((rx) => rx.test(text));
  const requiresAuthorizedVvs = VVS_PATTERNS.some((rx) => rx.test(text));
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

  return { requiresAuthorizedEl, requiresAuthorizedVvs, complianceFlags };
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
  const targetPayout = Math.round((recommended * (1 - offer.targetMarginRatio)) / 50) * 50;
  const grossMarginDkk = Math.max(0, recommended - targetPayout);
  const grossMarginPct = recommended > 0 ? Math.round((grossMarginDkk / recommended) * 100) : 0;

  return {
    ...raw,
    recommendedFixedPriceDkk: recommended,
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
  contactName: string;
  description: string;
  photoCount: number;
}): PrivateScopingBrief {
  const offer = getOfferDefinition(params.offerType);
  const guardrails = detectComplianceGuardrails(params.description);
  const inZone = isGreaterCopenhagenPostalCode(params.postalCode);

  const lower = params.description.toLowerCase();
  const tasks: z.infer<typeof scopingTaskSchema>[] = [];

  if (params.offerType === 'move_in') {
    tasks.push(
      {
        task: 'Mounting & hardware installation (TV, art, curtain rails)',
        trade: 'multi_trade',
        estimatedHours: 2.5,
        notes: 'Check wall type (concrete vs drywall) from photos.',
      },
      {
        task: 'Furniture/wardrobe assembly & lighting connection',
        trade: 'carpentry',
        estimatedHours: 3.0,
        notes: 'Standard lamp connections only unless autoriseret el flag triggered.',
      }
    );
  } else if (params.offerType === 'move_out') {
    tasks.push(
      {
        task: 'Wall patching, sanding & touch-up / room painting',
        trade: 'painting',
        estimatedHours: 6.0,
        notes: 'Match Danish flyttesyn handover standard.',
      },
      {
        task: 'Bathroom silicone/grout refresh & fixture tightening',
        trade: 'multi_trade',
        estimatedHours: 2.5,
        notes: 'Confirm wall/floor surface integrity on site.',
      }
    );
  } else if (params.offerType === 'retainer') {
    tasks.push(
      {
        task: 'Monthly preventative inspection & 48h ticket repairs',
        trade: 'multi_trade',
        estimatedHours: 4.0,
        notes: 'Includes initial site baseline checklist.',
      }
    );
  } else {
    tasks.push({
      task: 'Photo-scoped property maintenance & execution',
      trade: guardrails.requiresAuthorizedEl
        ? 'authorized_el'
        : guardrails.requiresAuthorizedVvs
        ? 'authorized_vvs'
        : 'multi_trade',
      estimatedHours: 3.5,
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
  const materialsDkk = params.offerType === 'move_out' ? 1200 : params.offerType === 'move_in' ? 450 : 350;

  let recommended = offer.defaultRecommendedDkk;
  if (guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs) {
    recommended = Math.min(offer.priceMaxDkk, recommended + 1200);
  }
  if (!inZone) {
    recommended += 600;
  }

  const zoneNoteDa = inZone
    ? `postnummer ${params.postalCode} (prioriteret zone i Storkøbenhavn)`
    : `postnummer ${params.postalCode} (inkl. kørselstillæg uden for Storkøbenhavn)`;
  const zoneNoteEn = inZone
    ? `postal code ${params.postalCode} (Greater Copenhagen priority zone)`
    : `postal code ${params.postalCode} (includes out-of-zone travel)`;

  const authSuffixDa =
    guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs
      ? ' Bemærk: Opgaven indeholder dele, der kræver autoriseret el/VVS-partner, hvilket er indregnet i vores koordinerede tilbud.'
      : '';
  const authSuffixEn =
    guardrails.requiresAuthorizedEl || guardrails.requiresAuthorizedVvs
      ? ' Note: Your scope includes work requiring a licensed Danish autoriseret el/VVS partner, which we coordinate directly within this offer.'
      : '';

  const greetingName = params.contactName || 'kunde';

  const draftQuoteDa = [
    `Hej ${greetingName},`,
    '',
    `Tak for din henvendelse og de ${params.photoCount} vedhæftede fotos for ${offer.da.name} i ${zoneNoteDa}.`,
    `Baseret på din beskrivelse foreslår vi en fast pris på ${recommended.toLocaleString('da-DK')} DKK${offer.billingUnit === 'monthly' ? '/md.' : ''} inkl. standardbeslag/materialer og koordineret udførelse på ét samlet besøg (estimat ca. ${totalHours} timer).${authSuffixDa}`,
    '',
    'Svar blot på denne besked for at bekræfte foretrukket dato, så booker vi vores tosprogede team.',
    '',
    'Med venlig hilsen,',
    'Nordic Handyman (CVR: 45009769)',
  ].join('\n');

  const draftQuoteEn = [
    `Hi ${params.contactName || 'there'},`,
    '',
    `Thank you for your request and ${params.photoCount} photo(s) for ${offer.en.name} in ${zoneNoteEn}.`,
    `Based on your scope, our recommended fixed price is ${recommended.toLocaleString('en-US')} DKK${offer.billingUnit === 'monthly' ? '/month' : ''} including standard hardware/materials and coordinated bilingual execution (estimated ~${totalHours} hours).${authSuffixEn}`,
    '',
    'Simply reply with your preferred window and we will confirm your booking.',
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
  description: string;
  contactName: string;
}): string {
  const offer = getOfferDefinition(params.offerType);
  return [
    'You are the internal operations estimator for Nordic Handyman in Greater Copenhagen (CVR: 45009769).',
    'Inspect the customer notes and attached photos and return ONLY valid JSON matching the exact schema below.',
    '',
    `Selected offer: ${offer.id} (${offer.en.name}, typical band ${offer.priceMinDkk}-${offer.priceMaxDkk} DKK ${offer.billingUnit})`,
    `Postal code: ${params.postalCode}`,
    `Customer name: ${params.contactName}`,
    `Customer note: ${params.description}`,
    '',
    'Danish Compliance Guardrails:',
    '- Set requiresAuthorizedEl=true if photos/notes suggest fixed electrical installation, fusebox/eltavle, new wiring/outlets, wet-zone electrical, EV charger, or recessed spots.',
    '- Set requiresAuthorizedVvs=true if photos/notes suggest concealed plumbing, pressurized water pipes, drainage/kloak, district heating/fjernvarme, gas, or wetroom membrane.',
    '- Target 35-45% gross margin; price competitively and clearly in DKK.',
    '- Write polite, ready-to-send fixed-price quotes in BOTH Danish (draftQuoteDa) and English (draftQuoteEn).',
    '',
    'Required JSON shape:',
    '{"taskBreakdown":[{"task":"string","trade":"multi_trade|carpentry|painting|cleaning|authorized_el|authorized_vvs","estimatedHours":number,"notes":"string"}],"estimatedHours":number,"estimatedMaterialsDkk":number,"suggestedPriceMinDkk":number,"suggestedPriceMaxDkk":number,"recommendedFixedPriceDkk":number,"requiresAuthorizedEl":boolean,"requiresAuthorizedVvs":boolean,"complianceFlags":["string"],"draftQuoteDa":"string","draftQuoteEn":"string"}',
  ].join('\n');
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
    contactName: params.contactName,
    description: params.description,
    photoCount: params.photos.length,
  });
}
