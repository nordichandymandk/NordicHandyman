import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/admin-auth';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json({ error: 'Supabase not configured.' }, { status: 503 });
  }

  const supabase = getSupabaseAdmin();
  const { data: quotes, error } = await supabase
    .from('quote_requests')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json(
      { error: `Failed to fetch quotes: ${error.message}` },
      { status: 500 }
    );
  }

  const enriched = await Promise.all(
    (quotes || []).map(async (quote) => {
      const paths: string[] = Array.isArray(quote.photo_paths) ? quote.photo_paths : [];
      const signedUrls: string[] = [];
      for (const path of paths) {
        const { data } = await supabase.storage
          .from('intake-photos')
          .createSignedUrl(path, 900);
        if (data?.signedUrl) signedUrls.push(data.signedUrl);
      }
      return { ...quote, signed_photo_urls: signedUrls };
    })
  );

  return NextResponse.json({ quotes: enriched });
}
