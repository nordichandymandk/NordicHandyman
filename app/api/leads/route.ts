import { NextResponse } from 'next/server';
import { notifyLeadSubmission } from '@/lib/notifications';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';
import { leadPayloadSchema } from '@/lib/validation/intake';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    if (!isSupabaseAdminConfigured()) {
      return NextResponse.json(
        { error: 'Lead service is not configured yet.' },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = leadPayloadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Invalid lead submission.',
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from('leads').insert([
      {
        contact_info: parsed.data.contact_info,
        message: parsed.data.message || null,
        source: parsed.data.source,
        language: parsed.data.language,
        service: parsed.data.service || null,
      },
    ]);

    if (error) {
      console.error('Lead insert failed:', error);
      return NextResponse.json({ error: 'Unable to save inquiry.' }, { status: 500 });
    }

    const notification = await notifyLeadSubmission({
      source: parsed.data.source,
      contactInfo: parsed.data.contact_info,
      service: parsed.data.service,
      language: parsed.data.language,
      message: parsed.data.message,
    });

    return NextResponse.json(
      {
        ok: true,
        notificationDispatched:
          notification.status === 'sent' || notification.status === 'webhook_sent',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Leads route error:', err);
    return NextResponse.json({ error: 'Unexpected server error.' }, { status: 500 });
  }
}
