import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { notifyPartnerInquiry } from '@/lib/notifications';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';
import { partnerInquirySchema } from '@/lib/validation/intake';

export const runtime = 'nodejs';

function generatePartnerCode(agencyName: string): string {
  const prefix =
    agencyName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '')
      .slice(0, 6) || 'PARTNER';
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${suffix}`;
}

export async function POST(request: Request) {
  try {
    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Partner service is not configured yet.' },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = partnerInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Invalid partner request.',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const assignedCode =
      parsed.data.preferredCode || generatePartnerCode(parsed.data.agencyName);

    const supabase = getSupabaseAdmin();

    const notification = await notifyPartnerInquiry({
      agencyName: parsed.data.agencyName,
      contactName: parsed.data.contactName,
      contactEmail: parsed.data.contactEmail,
      contactPhone: parsed.data.contactPhone,
      monthlyVolume: parsed.data.monthlyVolume,
      preferredCode: assignedCode,
      notes: parsed.data.notes,
    });

    const { error: partnerError } = await supabase.from('relocation_partners').insert([
      {
        agency_name: parsed.data.agencyName,
        contact_name: parsed.data.contactName,
        contact_email: parsed.data.contactEmail,
        contact_phone: parsed.data.contactPhone,
        estimated_monthly_relocations: parsed.data.monthlyVolume,
        preferred_referral_code: assignedCode,
        notes: parsed.data.notes,
        notification_status: notification.status,
      },
    ]);

    if (partnerError) {
      const tableMissing =
        partnerError.code === '42P01' ||
        partnerError.code === 'PGRST205' ||
        partnerError.message.includes('relocation_partners');

      if (!tableMissing) {
        return NextResponse.json(
          { error: 'Unable to save partner application.' },
          { status: 500 }
        );
      }

      await supabase.from('leads').insert([
        {
          contact_info: `${parsed.data.agencyName} — ${parsed.data.contactName} <${parsed.data.contactEmail}>`,
          message: `[PARTNER_INQUIRY] Code: ${assignedCode} | Volume: ${parsed.data.monthlyVolume}/mo | Phone: ${parsed.data.contactPhone || '-'} | Notes: ${parsed.data.notes || '-'}`,
          source: 'relocation_partner',
          language: parsed.data.language,
          service: 'partner_referral',
        },
      ]);
    }

    return NextResponse.json(
      {
        ok: true,
        assignedCode,
        notificationDispatched:
          notification.status === 'sent' || notification.status === 'webhook_sent',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Partner route error:', err);
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 });
  }
}
