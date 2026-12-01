import { z } from 'zod';
import { OFFER_TYPES, type OfferType } from '@/lib/offers';

export const ALLOWED_PHOTO_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
] as const;

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const MAX_PHOTOS = 4;

export function isValidContactPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export const intakeFieldsSchema = z
  .object({
    offerType: z.enum(OFFER_TYPES),
    postalCode: z
      .string()
      .trim()
      .regex(/^\d{4}$/, 'Postal code must be 4 digits (e.g. 2100, 2900, 1000).'),
    language: z.enum(['da', 'en']).default('da'),
    billingMode: z.enum(['b2c_inkl_moms', 'b2b_ekskl_moms']).optional(),
    partnerCode: z
      .string()
      .trim()
      .max(40)
      .optional()
      .default('')
      .transform((v) => v.toUpperCase().replace(/[^A-Z0-9_-]/g, '')),
    contactName: z.string().trim().min(2, 'Please provide your name.').max(120),
    contactEmail: z
      .string()
      .trim()
      .max(200)
      .optional()
      .default('')
      .refine((v) => v === '' || z.string().email().safeParse(v).success, {
        message: 'Please provide a valid email address.',
      }),
    contactPhone: z.string().trim().max(40).optional().default(''),
    description: z
      .string()
      .trim()
      .min(5, 'Please briefly describe the tasks (at least 5 characters).')
      .max(2000),
  })
  .refine(
    (data) => Boolean(data.contactEmail) || isValidContactPhone(data.contactPhone),
    {
      message: 'Provide at least a valid email address or an 8-digit phone number.',
      path: ['contactEmail'],
    }
  );

export type IntakeFieldsInput = z.infer<typeof intakeFieldsSchema>;

export interface ValidatedPhoto {
  filename: string;
  mimeType: (typeof ALLOWED_PHOTO_MIME_TYPES)[number];
  bytes: Buffer;
  size: number;
}

export async function validateUploadedPhotos(
  files: File[],
  offerType: OfferType
): Promise<{ ok: true; photos: ValidatedPhoto[] } | { ok: false; error: string }> {
  if (files.length > MAX_PHOTOS) {
    return { ok: false, error: `Maximum ${MAX_PHOTOS} photos allowed per request.` };
  }

  if (offerType !== 'retainer' && files.length === 0) {
    return {
      ok: false,
      error: 'Please upload 1 to 4 photos so we can scope your fixed-price quote.',
    };
  }

  const validated: ValidatedPhoto[] = [];
  for (const file of files) {
    const mimeType = file.type as (typeof ALLOWED_PHOTO_MIME_TYPES)[number];
    if (!ALLOWED_PHOTO_MIME_TYPES.includes(mimeType)) {
      return {
        ok: false,
        error: `Unsupported file type (${file.type || 'unknown'}). Allowed: JPEG, PNG, WebP, HEIC.`,
      };
    }
    if (file.size <= 0 || file.size > MAX_PHOTO_BYTES) {
      return {
        ok: false,
        error: `Each photo must be between 1 byte and 5 MB (${file.name}).`,
      };
    }
    const arrayBuffer = await file.arrayBuffer();
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80) || 'photo.jpg';
    validated.push({
      filename: safeName,
      mimeType,
      bytes: Buffer.from(arrayBuffer),
      size: file.size,
    });
  }

  return { ok: true, photos: validated };
}

export const leadPayloadSchema = z
  .object({
    contact_info: z.string().trim().min(3).max(250),
    message: z.string().trim().max(2500).optional().default(''),
    source: z
      .enum(['hero_capture', 'cta_capture', 'contact_page', 'service_inquiry'])
      .default('contact_page'),
    language: z.enum(['da', 'en']).default('da'),
    service: z.string().trim().max(120).optional().default(''),
  })
  .refine(
    (data) => {
      const info = data.contact_info;
      return info.includes('@') || isValidContactPhone(info);
    },
    {
      message: 'Please provide a valid email address or phone number.',
      path: ['contact_info'],
    }
  );

export type LeadPayloadInput = z.infer<typeof leadPayloadSchema>;

export const partnerInquirySchema = z.object({
  agencyName: z.string().trim().min(2, 'Please provide your agency or company name.').max(160),
  contactName: z.string().trim().min(2, 'Please provide a contact name.').max(120),
  contactEmail: z.string().trim().email('Please provide a valid work email.'),
  contactPhone: z.string().trim().max(40).optional().default(''),
  monthlyVolume: z.enum(['1-4', '5-10', '11-20', '20+']).default('5-10'),
  preferredCode: z
    .string()
    .trim()
    .max(32)
    .optional()
    .default('')
    .transform((v) => v.toUpperCase().replace(/[^A-Z0-9_-]/g, '')),
  notes: z.string().trim().max(2000).optional().default(''),
  language: z.enum(['da', 'en']).default('en'),
});

export const approveQuoteSchema = z.object({
  approvedPriceDkk: z.number().finite().positive().max(250000),
  targetSubcontractorPayoutDkk: z.number().finite().nonnegative().max(250000).optional(),
  operatorNotes: z.string().trim().max(2000).optional().default(''),
  status: z.enum(['approved', 'dispatched', 'rejected']).default('approved'),
});
