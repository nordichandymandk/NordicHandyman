import { formatVatLabel, getOfferDefinition, type BillingMode, type Language, type OfferType } from '@/lib/offers';
import type { PrivateScopingBrief } from '@/lib/ai-scoping';

export type NotificationStatus = 'sent' | 'webhook_sent' | 'not_configured' | 'failed';

export interface NotificationResult {
  status: NotificationStatus;
  channel: 'resend' | 'webhook' | 'none';
  recipient: string;
  detail?: string;
}

const DEFAULT_TO_EMAIL = 'kontakt@nordichandyman.dk';

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function dispatchEmailAndWebhook(params: {
  subject: string;
  text: string;
  html: string;
  metadata: Record<string, unknown>;
}): Promise<NotificationResult> {
  const recipient = process.env.NOTIFICATION_TO_EMAIL || DEFAULT_TO_EMAIL;
  const resendKey = process.env.RESEND_API_KEY;
  const resendBaseUrl = (process.env.RESEND_API_BASE_URL || 'https://api.resend.com').replace(/\/$/, '');
  const fromEmail =
    process.env.NOTIFICATION_FROM_EMAIL || 'Nordic Handyman Intake <onboarding@resend.dev>';
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;

  if (resendKey) {
    try {
      const response = await fetch(`${resendBaseUrl}/emails`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          subject: params.subject,
          text: params.text,
          html: params.html,
        }),
      });

      if (!response.ok) {
        const body = await response.text().catch(() => '');
        console.error('Resend notification failed:', response.status, body);
        return {
          status: 'failed',
          channel: 'resend',
          recipient,
          detail: `HTTP ${response.status}`,
        };
      }

      return { status: 'sent', channel: 'resend', recipient };
    } catch (error) {
      console.error('Resend notification threw:', error);
      return {
        status: 'failed',
        channel: 'resend',
        recipient,
        detail: error instanceof Error ? error.message : 'network error',
      };
    }
  }

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: recipient,
          subject: params.subject,
          text: params.text,
          ...params.metadata,
        }),
      });

      if (!response.ok) {
        return {
          status: 'failed',
          channel: 'webhook',
          recipient,
          detail: `HTTP ${response.status}`,
        };
      }

      return { status: 'webhook_sent', channel: 'webhook', recipient };
    } catch (error) {
      return {
        status: 'failed',
        channel: 'webhook',
        recipient,
        detail: error instanceof Error ? error.message : 'network error',
      };
    }
  }

  console.warn(
    `Email notification skipped (RESEND_API_KEY / ALERT_WEBHOOK_URL unset). Intended recipient: ${recipient}. Subject: ${params.subject}`
  );
  return {
    status: 'not_configured',
    channel: 'none',
    recipient,
    detail: 'Set RESEND_API_KEY (or ALERT_WEBHOOK_URL) to deliver live emails.',
  };
}

export async function notifyIntakeSubmission(params: {
  referenceCode: string;
  offerType: OfferType;
  postalCode: string;
  language: Language;
  billingMode: BillingMode;
  partnerCode: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  description: string;
  signedPhotoUrls: string[];
  scoping: PrivateScopingBrief;
}): Promise<NotificationResult> {
  const offer = getOfferDefinition(params.offerType);
  const vatLabel = formatVatLabel(
    params.billingMode === 'b2b_ekskl_moms' ? 'ekskl_moms' : 'inkl_moms',
    'da'
  );
  const flags = params.scoping.complianceFlags.length
    ? params.scoping.complianceFlags.join(' | ')
    : 'Ingen el/VVS-flag';

  const subject = `[${params.referenceCode}] Ny Photo-to-Quote (${offer.da.shortTitle}, ${params.postalCode})${
    params.partnerCode ? ` · Partner: ${params.partnerCode}` : ''
  }`;

  const text = [
    `Reference: ${params.referenceCode}`,
    `Pakke: ${offer.da.name} (${offer.en.name})`,
    `Postnummer: ${params.postalCode} | Sprog: ${params.language.toUpperCase()}`,
    `Fakturering: ${params.billingMode} (${vatLabel})`,
    params.partnerCode ? `Partner / Referral kode: ${params.partnerCode} (10% partner tracking)` : '',
    `Kunde: ${params.contactName}`,
    `E-mail: ${params.contactEmail || '-'} | Telefon: ${params.contactPhone || '-'}`,
    '',
    `Beskrivelse: ${params.description}`,
    '',
    `AI Scoping (${params.scoping.provider}):`,
    `- Anbefalet fastpris: ${params.scoping.recommendedFixedPriceDkk} DKK ${vatLabel}`,
    `- SKAT split: Arbejdsløn ${params.scoping.estimatedLaborDkk} DKK | Materialer ${params.scoping.estimatedMaterialsDkk} DKK | Kørsel ${params.scoping.estimatedTransportDkk} DKK`,
    `- Servicefradrag (2026): ${params.scoping.servicefradragNote}`,
    `- Estimeret underleverandør payout: ${params.scoping.targetSubcontractorPayoutDkk} DKK (margin ~${params.scoping.estimatedGrossMarginPct}%)`,
    `- Estimat timer: ${params.scoping.estimatedHours} t`,
    `- Compliance: ${flags}`,
    '',
    `Fotos (${params.signedPhotoUrls.length}):`,
    ...params.signedPhotoUrls,
    '',
    '--- UDKAST TILBAGE (DA) ---',
    params.scoping.draftQuoteDa,
    '',
    '--- DRAFT QUOTE (EN) ---',
    params.scoping.draftQuoteEn,
  ]
    .filter(Boolean)
    .join('\n');

  const photoHtml = params.signedPhotoUrls.length
    ? `<ul>${params.signedPhotoUrls
        .map(
          (url, idx) =>
            `<li><a href="${escapeHtml(url)}">Foto ${idx + 1} (signeret link, udløber om 1 time)</a></li>`
        )
        .join('')}</ul>`
    : '<p>Ingen fotos vedhæftet.</p>';

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#0f172a;max-width:680px;line-height:1.5">
      <h2 style="margin-bottom:4px">Ny Photo-to-Quote: ${escapeHtml(params.referenceCode)}</h2>
      <p style="margin-top:0;color:#475569">${escapeHtml(offer.da.name)} · Postnr. ${escapeHtml(params.postalCode)} · ${escapeHtml(vatLabel)}</p>
      <table style="border-collapse:collapse;width:100%;margin:16px 0">
        <tr><td style="padding:6px;border:1px solid #e2e8f0"><strong>Kunde</strong></td><td style="padding:6px;border:1px solid #e2e8f0">${escapeHtml(params.contactName)}</td></tr>
        <tr><td style="padding:6px;border:1px solid #e2e8f0"><strong>Kontakt</strong></td><td style="padding:6px;border:1px solid #e2e8f0">${escapeHtml(params.contactEmail || '-')} / ${escapeHtml(params.contactPhone || '-')}</td></tr>
        <tr><td style="padding:6px;border:1px solid #e2e8f0"><strong>Partnerkode</strong></td><td style="padding:6px;border:1px solid #e2e8f0">${escapeHtml(params.partnerCode || 'Direkte')}</td></tr>
        <tr><td style="padding:6px;border:1px solid #e2e8f0"><strong>Anbefalet fastpris</strong></td><td style="padding:6px;border:1px solid #e2e8f0">${params.scoping.recommendedFixedPriceDkk} DKK ${escapeHtml(vatLabel)} (Margin ~${params.scoping.estimatedGrossMarginPct}%)</td></tr>
        <tr><td style="padding:6px;border:1px solid #e2e8f0"><strong>Compliance</strong></td><td style="padding:6px;border:1px solid #e2e8f0">${escapeHtml(flags)}</td></tr>
      </table>
      <p><strong>Kundens note:</strong><br/>${escapeHtml(params.description)}</p>
      <p><strong>Uploadede fotos (${params.signedPhotoUrls.length}):</strong></p>
      ${photoHtml}
      <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0"/>
      <p><strong>Tilbudsudkast (DA):</strong></p>
      <pre style="white-space:pre-wrap;background:#f8fafc;padding:12px;border:1px solid #e2e8f0">${escapeHtml(params.scoping.draftQuoteDa)}</pre>
      <p><strong>Draft Quote (EN):</strong></p>
      <pre style="white-space:pre-wrap;background:#f8fafc;padding:12px;border:1px solid #e2e8f0">${escapeHtml(params.scoping.draftQuoteEn)}</pre>
    </div>
  `;

  return dispatchEmailAndWebhook({
    subject,
    text,
    html,
    metadata: {
      event: 'photo_to_quote_intake',
      referenceCode: params.referenceCode,
      offerType: params.offerType,
      postalCode: params.postalCode,
      partnerCode: params.partnerCode,
      billingMode: params.billingMode,
      recommendedFixedPriceDkk: params.scoping.recommendedFixedPriceDkk,
    },
  });
}

export async function notifyLeadSubmission(params: {
  source: string;
  contactInfo: string;
  service: string;
  language: string;
  message: string;
}): Promise<NotificationResult> {
  const subject = `[Nordic Handyman Lead] ${params.source}${
    params.service ? ` (${params.service})` : ''
  }`;
  const text = [
    `Kilde: ${params.source}`,
    `Sprog: ${params.language}`,
    `Service: ${params.service || '-'}`,
    `Kontakt: ${params.contactInfo}`,
    `Besked: ${params.message || '-'}`,
  ].join('\n');
  const html = `<p><strong>Kilde:</strong> ${escapeHtml(params.source)}</p>
    <p><strong>Service:</strong> ${escapeHtml(params.service || '-')}</p>
    <p><strong>Kontakt:</strong> ${escapeHtml(params.contactInfo)}</p>
    <p><strong>Besked:</strong> ${escapeHtml(params.message || '-')}</p>`;

  return dispatchEmailAndWebhook({
    subject,
    text,
    html,
    metadata: { event: 'lead_capture', ...params },
  });
}

export async function notifyPartnerInquiry(params: {
  agencyName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  monthlyVolume: string;
  preferredCode: string;
  notes: string;
}): Promise<NotificationResult> {
  const subject = `[Partner Inquiry] ${params.agencyName} (${params.monthlyVolume}/md.)`;
  const text = [
    `Relocation / B2B Partner: ${params.agencyName}`,
    `Kontaktperson: ${params.contactName}`,
    `E-mail: ${params.contactEmail} | Telefon: ${params.contactPhone || '-'}`,
    `Estimeret volumen: ${params.monthlyVolume} relocations/md.`,
    `Ønsket partnerkode: ${params.preferredCode || '-'}`,
    `Noter: ${params.notes || '-'}`,
  ].join('\n');
  const html = `<h2>Ny Relocation Partner Henvendelse</h2>
    <p><strong>Bureau / Virksomhed:</strong> ${escapeHtml(params.agencyName)}</p>
    <p><strong>Kontakt:</strong> ${escapeHtml(params.contactName)} (${escapeHtml(params.contactEmail)})</p>
    <p><strong>Volumen:</strong> ${escapeHtml(params.monthlyVolume)} / md.</p>
    <p><strong>Partnerkode:</strong> ${escapeHtml(params.preferredCode || '-')}</p>
    <p><strong>Noter:</strong> ${escapeHtml(params.notes || '-')}</p>`;

  return dispatchEmailAndWebhook({
    subject,
    text,
    html,
    metadata: { event: 'partner_inquiry', ...params },
  });
}
