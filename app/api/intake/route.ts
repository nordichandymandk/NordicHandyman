import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { runPrivateAiScoping } from '@/lib/ai-scoping';
import { notifyIntakeSubmission } from '@/lib/notifications';
import { getOfferDefinition } from '@/lib/offers';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';
import {
  intakeFieldsSchema,
  validateUploadedPhotos,
} from '@/lib/validation/intake';

export const runtime = 'nodejs';

function buildReferenceCode(): string {
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `NH-${new Date().getUTCFullYear()}-${rand}`;
}

export async function POST(request: Request) {
  try {
    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Intake backend is not configured yet.' },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const rawFields = {
      offerType: String(formData.get('offerType') ?? ''),
      postalCode: String(formData.get('postalCode') ?? ''),
      language: String(formData.get('language') ?? 'da'),
      billingMode: formData.get('billingMode')
        ? String(formData.get('billingMode'))
        : undefined,
      partnerCode: String(formData.get('partnerCode') ?? ''),
      contactName: String(formData.get('contactName') ?? ''),
      contactEmail: String(formData.get('contactEmail') ?? ''),
      contactPhone: String(formData.get('contactPhone') ?? ''),
      description: String(formData.get('description') ?? ''),
    };

    const parsedFields = intakeFieldsSchema.safeParse(rawFields);
    if (!parsedFields.success) {
      return NextResponse.json(
        {
          error: parsedFields.error.issues[0]?.message || 'Invalid intake submission.',
          issues: parsedFields.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const photoEntries = formData
      .getAll('photos')
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    const validatedPhotos = await validateUploadedPhotos(
      photoEntries,
      parsedFields.data.offerType
    );

    if (!validatedPhotos.ok) {
      return NextResponse.json({ error: validatedPhotos.error }, { status: 400 });
    }

    const offer = getOfferDefinition(parsedFields.data.offerType);
    const billingMode =
      parsedFields.data.billingMode ||
      (offer.vatTreatment === 'ekskl_moms' ? 'b2b_ekskl_moms' : 'b2c_inkl_moms');

    const supabase = getSupabaseAdmin();
    const requestId = crypto.randomUUID();
    const referenceCode = buildReferenceCode();
    const uploadedPaths: string[] = [];
    const signedPhotoUrls: string[] = [];

    for (let i = 0; i < validatedPhotos.photos.length; i += 1) {
      const photo = validatedPhotos.photos[i];
      const objectPath = `${requestId}/${i + 1}-${photo.filename}`;
      const { error: uploadError } = await supabase.storage
        .from('intake-photos')
        .upload(objectPath, photo.bytes, {
          contentType: photo.mimeType,
          upsert: false,
        });

      if (uploadError) {
        if (uploadedPaths.length > 0) {
          await supabase.storage.from('intake-photos').remove(uploadedPaths);
        }
        return NextResponse.json(
          { error: `Failed to store uploaded photo: ${uploadError.message}` },
          { status: 502 }
        );
      }

      uploadedPaths.push(objectPath);
      const { data: signed } = await supabase.storage
        .from('intake-photos')
        .createSignedUrl(objectPath, 3600);
      if (signed?.signedUrl) {
        signedPhotoUrls.push(signed.signedUrl);
      }
    }

    const scoping = await runPrivateAiScoping({
      offerType: parsedFields.data.offerType,
      postalCode: parsedFields.data.postalCode,
      language: parsedFields.data.language,
      billingMode,
      partnerCode: parsedFields.data.partnerCode,
      contactName: parsedFields.data.contactName,
      description: parsedFields.data.description,
      photos: validatedPhotos.photos,
    });

    const notification = await notifyIntakeSubmission({
      referenceCode,
      offerType: parsedFields.data.offerType,
      postalCode: parsedFields.data.postalCode,
      language: parsedFields.data.language,
      billingMode,
      partnerCode: parsedFields.data.partnerCode,
      contactName: parsedFields.data.contactName,
      contactEmail: parsedFields.data.contactEmail,
      contactPhone: parsedFields.data.contactPhone,
      description: parsedFields.data.description,
      signedPhotoUrls,
      scoping,
    });

    const contactParts = [
      parsedFields.data.contactName,
      parsedFields.data.contactEmail ? `<${parsedFields.data.contactEmail}>` : '',
      parsedFields.data.contactPhone ? `(${parsedFields.data.contactPhone})` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const leadSummary = [
      `[${referenceCode}]`,
      `Postal: ${parsedFields.data.postalCode}`,
      `Billing: ${billingMode}`,
      parsedFields.data.partnerCode ? `Partner: ${parsedFields.data.partnerCode}` : '',
      `Photos: ${uploadedPaths.length}`,
      `Est: ${scoping.recommendedFixedPriceDkk} DKK`,
      `Alert: ${notification.status}`,
      scoping.requiresAuthorizedEl ? 'FLAG:AUTORISERET_EL' : '',
      scoping.requiresAuthorizedVvs ? 'FLAG:AUTORISERET_VVS' : '',
      `Note: ${parsedFields.data.description}`,
    ]
      .filter(Boolean)
      .join(' | ');

    const { data: leadRow, error: leadError } = await supabase
      .from('leads')
      .insert([
        {
          contact_info: contactParts,
          message: leadSummary,
          source: 'photo_to_quote',
          language: parsedFields.data.language,
          service: parsedFields.data.offerType,
        },
      ])
      .select('id')
      .single();

    if (leadError) {
      console.error('Failed to insert lead record:', leadError);
    }

    const { error: quoteError } = await supabase.from('quote_requests').insert([
      {
        id: requestId,
        lead_id: leadRow?.id ?? null,
        reference_code: referenceCode,
        offer_type: parsedFields.data.offerType,
        postal_code: parsedFields.data.postalCode,
        language: parsedFields.data.language,
        billing_mode: billingMode,
        partner_code: parsedFields.data.partnerCode,
        notification_status: notification.status,
        contact_name: parsedFields.data.contactName,
        contact_email: parsedFields.data.contactEmail,
        contact_phone: parsedFields.data.contactPhone,
        description: parsedFields.data.description,
        photo_paths: uploadedPaths,
        scoping_status: 'draft_ready',
        ai_provider: scoping.provider,
        ai_task_breakdown: scoping.taskBreakdown,
        estimated_hours: scoping.estimatedHours,
        estimated_labor_dkk: scoping.estimatedLaborDkk,
        estimated_materials_dkk: scoping.estimatedMaterialsDkk,
        estimated_transport_dkk: scoping.estimatedTransportDkk,
        servicefradrag_eligible: scoping.servicefradragEligible,
        suggested_price_min_dkk: scoping.suggestedPriceMinDkk,
        suggested_price_max_dkk: scoping.suggestedPriceMaxDkk,
        recommended_fixed_price_dkk: scoping.recommendedFixedPriceDkk,
        target_subcontractor_payout_dkk: scoping.targetSubcontractorPayoutDkk,
        requires_authorized_el: scoping.requiresAuthorizedEl,
        requires_authorized_vvs: scoping.requiresAuthorizedVvs,
        compliance_flags: scoping.complianceFlags,
        draft_quote_da: scoping.draftQuoteDa,
        draft_quote_en: scoping.draftQuoteEn,
      },
    ]);

    if (quoteError) {
      const tableMissing =
        quoteError.code === '42P01' ||
        quoteError.code === 'PGRST205' ||
        quoteError.message.includes('quote_requests');

      if (!tableMissing) {
        return NextResponse.json(
          { error: 'Could not save quote request.' },
          { status: 500 }
        );
      }

      if (leadRow?.id) {
        await supabase
          .from('leads')
          .update({
            message: `${leadSummary}\n[SCOPING_JSON]${JSON.stringify({
              referenceCode,
              offerType: parsedFields.data.offerType,
              postalCode: parsedFields.data.postalCode,
              billingMode,
              partnerCode: parsedFields.data.partnerCode,
              notificationStatus: notification.status,
              photoPaths: uploadedPaths,
              scoping,
            })}`,
          })
          .eq('id', leadRow.id);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        offerType: parsedFields.data.offerType,
        postalCode: parsedFields.data.postalCode,
        photoCount: uploadedPaths.length,
        estimatedResponseMinutes: 15,
        notificationDispatched:
          notification.status === 'sent' || notification.status === 'webhook_sent',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Intake error:', err);
    return NextResponse.json(
      { error: 'Unexpected error processing your request.' },
      { status: 500 }
    );
  }
}
