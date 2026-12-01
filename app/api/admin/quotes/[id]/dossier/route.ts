import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyAdminRequest } from '@/lib/admin-auth';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

const createDossierSchema = z.object({
  propertySummary: z.string().min(3).max(300),
  postalCode: z.string().regex(/^\d{4}$/),
  billingMode: z.enum(['b2c_inkl_moms', 'b2b_ekskl_moms']).default('b2c_inkl_moms'),
  partnerCode: z.string().max(40).optional().default(''),
  eanNumber: z.string().max(32).optional().default(''),
  laborDkk: z.number().nonnegative(),
  materialsDkk: z.number().nonnegative(),
  transportDkk: z.number().nonnegative().default(0),
  servicefradragEligible: z.boolean().default(false),
  elVvsSignoff: z.string().max(500).optional().default(''),
  beforePhotoPaths: z.array(z.string()).default([]),
  afterPhotoPaths: z.array(z.string()).default([]),
  completedTasks: z
    .array(
      z.object({
        task: z.string().min(1),
        status: z.string().min(1),
        signedBy: z.string().min(1),
      })
    )
    .min(1),
});

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json({ error: 'Supabase not configured.' }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createDossierSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid dossier payload.' },
      { status: 400 }
    );
  }

  const totalDkk =
    parsed.data.laborDkk + parsed.data.materialsDkk + parsed.data.transportDkk;
  const shareToken = crypto.randomBytes(12).toString('hex');
  const supabase = getSupabaseAdmin();

  const { data: quoteRow } = await supabase
    .from('quote_requests')
    .select('reference_code')
    .eq('id', params.id)
    .maybeSingle();

  const referenceCode =
    quoteRow?.reference_code || `NH-${new Date().getUTCFullYear()}-${shareToken.slice(0, 4).toUpperCase()}`;

  const { data, error } = await supabase
    .from('handover_dossiers')
    .insert([
      {
        quote_request_id: quoteRow ? params.id : null,
        reference_code: referenceCode,
        share_token: shareToken,
        property_summary: parsed.data.propertySummary,
        postal_code: parsed.data.postalCode,
        billing_mode: parsed.data.billingMode,
        partner_code: parsed.data.partnerCode,
        ean_number: parsed.data.eanNumber,
        labor_dkk: parsed.data.laborDkk,
        materials_dkk: parsed.data.materialsDkk,
        transport_dkk: parsed.data.transportDkk,
        total_dkk: totalDkk,
        servicefradrag_eligible: parsed.data.servicefradragEligible,
        el_vvs_signoff: parsed.data.elVvsSignoff,
        before_photo_paths: parsed.data.beforePhotoPaths,
        after_photo_paths: parsed.data.afterPhotoPaths,
        completed_tasks: parsed.data.completedTasks,
        completed_at: new Date().toISOString(),
      },
    ])
    .select('*')
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Failed to publish handover dossier: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      dossierId: data.id,
      shareUrl: `/dossier/${shareToken}`,
    },
    { status: 201 }
  );
}
