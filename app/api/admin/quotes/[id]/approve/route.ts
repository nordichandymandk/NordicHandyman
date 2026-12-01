import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/admin-auth';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';
import { approveQuoteSchema } from '@/lib/validation/intake';

export const runtime = 'nodejs';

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
  const parsed = approveQuoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || 'Invalid approval payload.' },
      { status: 400 }
    );
  }

  const targetPayout =
    parsed.data.targetSubcontractorPayoutDkk ??
    Math.round((parsed.data.approvedPriceDkk * 0.6) / 50) * 50;

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('quote_requests')
    .update({
      scoping_status: parsed.data.status,
      approved_price_dkk: parsed.data.approvedPriceDkk,
      target_subcontractor_payout_dkk: targetPayout,
      operator_notes: parsed.data.operatorNotes,
      approved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', params.id)
    .select('*')
    .single();

  if (error) {
    return NextResponse.json(
      { error: `Could not update quote request: ${error.message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, quote: data });
}
