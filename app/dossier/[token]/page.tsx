import { notFound } from 'next/navigation';
import {
  HandoverDossierView,
  type HandoverDossierData,
} from '@/components/handover-dossier-view';
import { getSupabaseAdmin, isSupabaseAdminConfigured } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';

export default async function ShareableDossierPage({
  params,
}: {
  params: { token: string };
}) {
  if (!isSupabaseAdminConfigured()) {
    notFound();
  }

  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('handover_dossiers')
    .select('*')
    .eq('share_token', params.token)
    .single();

  if (error || !data) {
    notFound();
  }

  const beforePaths: string[] = Array.isArray(data.before_photo_paths)
    ? data.before_photo_paths
    : [];
  const afterPaths: string[] = Array.isArray(data.after_photo_paths)
    ? data.after_photo_paths
    : [];

  const photos = await Promise.all(
    beforePaths.map(async (beforePath, idx) => {
      const afterPath = afterPaths[idx] || beforePath;
      const [{ data: bSigned }, { data: aSigned }] = await Promise.all([
        supabase.storage.from('intake-photos').createSignedUrl(beforePath, 604800),
        supabase.storage.from('intake-photos').createSignedUrl(afterPath, 604800),
      ]);
      return {
        label: `Area ${idx + 1}`,
        beforeUrl: bSigned?.signedUrl || '/images/ejendomspleje-new.jpg',
        afterUrl: aSigned?.signedUrl || '/images/ejendomspleje-new.jpg',
        timestamp: data.completed_at || data.created_at,
      };
    })
  );

  const dossier: HandoverDossierData = {
    referenceCode: data.reference_code,
    isSample: false,
    propertySummary: data.property_summary,
    postalCode: data.postal_code,
    completedAt: data.completed_at || new Date(data.created_at).toISOString().slice(0, 16),
    partnerCode: data.partner_code || undefined,
    eanNumber: data.ean_number || undefined,
    billingMode: data.billing_mode || 'b2c_inkl_moms',
    laborDkk: Number(data.labor_dkk || 0),
    materialsDkk: Number(data.materials_dkk || 0),
    transportDkk: Number(data.transport_dkk || 0),
    totalDkk: Number(data.total_dkk || 0),
    servicefradragEligible: Boolean(data.servicefradrag_eligible),
    elVvsSignoff: data.el_vvs_signoff || undefined,
    photos,
    checklist: Array.isArray(data.completed_tasks) ? data.completed_tasks : [],
  };

  return <HandoverDossierView dossier={dossier} />;
}
