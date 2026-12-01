'use client';

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Tag,
  Upload,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';
import {
  OFFER_CATALOG,
  OFFER_TYPES,
  type BillingMode,
  type OfferType,
} from '@/lib/offers';

interface PhotoPreview {
  id: string;
  file: File;
  url: string;
}

interface IntakeSuccess {
  referenceCode: string;
  offerType: OfferType;
  postalCode: string;
  photoCount: number;
}

const PRIORITY_ZONES = [
  { code: '2150', label: 'Nordhavn' },
  { code: '2100', label: 'Østerbro' },
  { code: '2000', label: 'Frederiksberg' },
  { code: '1000', label: 'Indre By' },
  { code: '2900', label: 'Hellerup' },
  { code: '2800', label: 'Lyngby' },
];

export interface IntakePrefillPayload {
  offer?: OfferType;
  postalCode?: string;
  description?: string;
  partnerCode?: string;
  nonce?: number;
}

function IntakeQueryParamSync({
  onQueryPrefill,
}: {
  onQueryPrefill: (payload: IntakePrefillPayload) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const offerParam = searchParams.get('offer') as OfferType | null;
    const postalParam = searchParams.get('postal');
    const noteParam = searchParams.get('note');
    const partnerParam = searchParams.get('partner');
    if (
      (offerParam && OFFER_TYPES.includes(offerParam)) ||
      postalParam ||
      noteParam ||
      partnerParam
    ) {
      onQueryPrefill({
        offer: offerParam && OFFER_TYPES.includes(offerParam) ? offerParam : undefined,
        postalCode: postalParam ? postalParam.replace(/\D/g, '').slice(0, 4) : undefined,
        description: noteParam || undefined,
        partnerCode: partnerParam ? partnerParam.toUpperCase() : undefined,
      });
    }
  }, [searchParams, onQueryPrefill]);

  return null;
}

export function PhotoQuoteWidget({
  selectedOffer: controlledOffer,
  onSelectOffer: controlledOnSelectOffer,
  initialOffer = 'move_in',
  initialPostalCode = '',
  forcedLang,
  prefill,
}: {
  selectedOffer?: OfferType;
  onSelectOffer?: (offer: OfferType) => void;
  initialOffer?: OfferType;
  initialPostalCode?: string;
  forcedLang?: 'da' | 'en';
  prefill?: IntakePrefillPayload | null;
}) {
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [internalOffer, setInternalOffer] = useState<OfferType>(initialOffer);
  const selectedOffer = controlledOffer ?? internalOffer;
  const onSelectOffer = controlledOnSelectOffer ?? setInternalOffer;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);
  const [postalCode, setPostalCode] = useState(initialPostalCode);
  const [description, setDescription] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [billingMode, setBillingMode] = useState<BillingMode>('b2c_inkl_moms');
  const [partnerCode, setPartnerCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<IntakeSuccess | null>(null);

  const applyPrefill = useCallback(
    (payload: IntakePrefillPayload) => {
      if (payload.offer) onSelectOffer(payload.offer);
      if (payload.postalCode) setPostalCode(payload.postalCode);
      if (payload.description) setDescription(payload.description);
      if (payload.partnerCode) setPartnerCode(payload.partnerCode);
      if (payload.postalCode || payload.description) {
        setStep(2);
      }
    },
    [onSelectOffer]
  );

  useEffect(() => {
    if (prefill && (prefill.postalCode || prefill.description || prefill.offer || prefill.partnerCode)) {
      applyPrefill(prefill);
    }
  }, [prefill, applyPrefill]);

  const activeOffer = useMemo(() => OFFER_CATALOG[selectedOffer], [selectedOffer]);

  useEffect(() => {
    setBillingMode(
      activeOffer.vatTreatment === 'ekskl_moms' ? 'b2b_ekskl_moms' : 'b2c_inkl_moms'
    );
  }, [activeOffer.vatTreatment]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [photos]);

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList) return;
    const incoming = Array.from(fileList);
    const remainingSlots = 4 - photos.length;

    if (remainingSlots <= 0) {
      toast.error(
        lang === 'da'
          ? 'Maksimum 4 fotos pr. forespørgsel.'
          : 'Maximum 4 photos per request.'
      );
      return;
    }

    const accepted: PhotoPreview[] = [];
    for (const file of incoming.slice(0, remainingSlots)) {
      if (!['image/jpeg', 'image/png', 'image/webp', 'image/heic'].includes(file.type)) {
        toast.error(
          lang === 'da'
            ? `Filformatet (${file.name}) understøttes ikke. Brug JPEG, PNG, WebP eller HEIC.`
            : `Unsupported format (${file.name}). Use JPEG, PNG, WebP, or HEIC.`
        );
        continue;
      }
      if (file.size > 5 * 1024 * 1024) {
        toast.error(
          lang === 'da'
            ? `${file.name} er over 5 MB.`
            : `${file.name} exceeds the 5 MB limit.`
        );
        continue;
      }
      accepted.push({
        id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        file,
        url: URL.createObjectURL(file),
      });
    }

    if (accepted.length > 0) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleNextFromStep2 = () => {
    if (!/^\d{4}$/.test(postalCode.trim())) {
      toast.error(
        lang === 'da'
          ? 'Indtast et gyldigt 4-cifret dansk postnummer (f.eks. 2100 eller 2900).'
          : 'Enter a valid 4-digit Danish postal code (e.g. 2100 or 2900).'
      );
      return;
    }
    if (activeOffer.requiresPhotos && photos.length === 0) {
      toast.error(
        lang === 'da'
          ? 'Upload venligst 1–4 fotos, så vi kan vurdere opgaven og give en fast pris.'
          : 'Please upload 1–4 photos so we can scope your fixed-price quote.'
      );
      return;
    }
    if (description.trim().length < 5) {
      toast.error(
        lang === 'da'
          ? 'Beskriv kort opgaven (mindst 5 tegn).'
          : 'Please add a brief task note (at least 5 characters).'
      );
      return;
    }
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim().length < 2) {
      toast.error(
        lang === 'da' ? 'Indtast venligst dit navn.' : 'Please enter your name.'
      );
      return;
    }
    if (!contactEmail.trim() && contactPhone.replace(/\D/g, '').length < 8) {
      toast.error(
        lang === 'da'
          ? 'Indtast e-mail eller et gyldigt telefonnummer.'
          : 'Provide a valid email address or phone number.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('offerType', selectedOffer);
      payload.append('postalCode', postalCode.trim());
      payload.append('language', lang);
      payload.append('billingMode', billingMode);
      payload.append('partnerCode', partnerCode.trim());
      payload.append('contactName', contactName.trim());
      payload.append('contactEmail', contactEmail.trim());
      payload.append('contactPhone', contactPhone.trim());
      payload.append('description', description.trim());
      photos.forEach((p) => payload.append('photos', p.file));

      const response = await fetch('/api/intake', {
        method: 'POST',
        body: payload,
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        referenceCode?: string;
        offerType?: OfferType;
        postalCode?: string;
        photoCount?: number;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Submission failed');
      }

      setReceipt({
        referenceCode: result.referenceCode || 'NH-RECEIVED',
        offerType: result.offerType || selectedOffer,
        postalCode: result.postalCode || postalCode.trim(),
        photoCount: result.photoCount ?? photos.length,
      });

      toast.success(
        lang === 'da'
          ? 'Modtaget! Vores team er alarmeret og sender fastpristilbud hurtigst muligt.'
          : 'Received! Our team has been alerted and will issue your fixed-price quote shortly.'
      );
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : lang === 'da'
          ? 'Der opstod en fejl. Prøv igen.'
          : 'Something went wrong. Please try again.';
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetWidget = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.url));
    setPhotos([]);
    setPostalCode('');
    setDescription('');
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setPartnerCode('');
    setReceipt(null);
    setStep(1);
  };

  if (receipt) {
    const offerName = OFFER_CATALOG[receipt.offerType][lang].name;
    return (
      <div
        id="quote-intake"
        className="bg-white/95 backdrop-blur-xl text-nordic-navy p-8 md:p-10 shadow-2xl border border-nordic-gold/30"
      >
        <div className="flex items-center gap-3 text-nordic-gold text-[10px] font-bold uppercase tracking-[0.35em] mb-4">
          <CheckCircle2 className="w-4 h-4" />
          {lang === 'da' ? 'Foto-vurdering modtaget' : 'Photo-to-Quote Received'}
        </div>
        <h3 className="font-serif text-3xl text-nordic-navy mb-3">
          {lang === 'da'
            ? 'Dit fastpristilbud er på vej'
            : 'Your Fixed-Price Quote Is Underway'}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed mb-6">
          {lang === 'da'
            ? 'Vores tosprogede team (kontakt@nordichandyman.dk) gennemgår dine billeder, tjekker evt. krav til autoriseret el/VVS og sender et skriftligt fastpristilbud inden for 15 minutter i åbningstiden.'
            : 'Our bilingual operations lead (kontakt@nordichandyman.dk) is reviewing your photos, checking any Danish autoriseret el/VVS rules, and preparing a written fixed-price offer within 15 minutes during business hours.'}
        </p>

        <div className="bg-slate-50 border border-slate-200 p-5 space-y-2 text-xs mb-6">
          <div className="flex justify-between">
            <span className="text-slate-500 uppercase tracking-wider font-semibold">
              {lang === 'da' ? 'Reference' : 'Reference'}
            </span>
            <span className="font-mono font-bold text-nordic-navy">
              {receipt.referenceCode}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 uppercase tracking-wider font-semibold">
              {lang === 'da' ? 'Valgt løsning' : 'Selected Offer'}
            </span>
            <span className="font-semibold text-nordic-navy">{offerName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 uppercase tracking-wider font-semibold">
              {lang === 'da' ? 'Postnummer' : 'Postal Code'}
            </span>
            <span className="font-semibold text-nordic-navy">{receipt.postalCode}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 uppercase tracking-wider font-semibold">
              {lang === 'da' ? 'Uploadede fotos' : 'Photos Uploaded'}
            </span>
            <span className="font-semibold text-nordic-navy">{receipt.photoCount}</span>
          </div>
        </div>

        <Button
          type="button"
          onClick={resetWidget}
          className="w-full h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] transition-colors"
        >
          {lang === 'da' ? 'Send en ny opgave' : 'Submit Another Request'}
        </Button>
      </div>
    );
  }

  return (
    <div
      id="quote-intake"
      className="bg-white/95 backdrop-blur-xl text-nordic-navy p-6 sm:p-8 shadow-2xl border border-nordic-gold/30"
    >
      <Suspense fallback={null}>
        <IntakeQueryParamSync onQueryPrefill={applyPrefill} />
      </Suspense>
      {/* Header & Step Progress */}
      <div className="flex items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
        <div>
          <p className="text-[10px] uppercase tracking-[0.35em] text-nordic-gold font-bold flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            {lang === 'da' ? 'Photo-to-Quote · 15 min.' : 'Photo-to-Quote · 15 Min'}
          </p>
          <h3 className="font-serif text-2xl text-nordic-navy mt-1">
            {lang === 'da' ? 'Få et fastpristilbud' : 'Request a Fixed-Price Quote'}
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest">
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => {
                if (n < step) setStep(n as 1 | 2 | 3);
              }}
              className={`w-7 h-7 flex items-center justify-center border transition-colors ${
                step === n
                  ? 'bg-nordic-navy text-white border-nordic-navy'
                  : n < step
                  ? 'bg-nordic-gold/15 text-nordic-navy border-nordic-gold cursor-pointer'
                  : 'bg-slate-50 text-slate-400 border-slate-200 cursor-default'
              }`}
              aria-label={`Step ${n}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {/* Step 1: Offer Selection */}
      {step === 1 && (
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {lang === 'da' ? 'Trin 1 — Vælg pakke eller aftale' : 'Step 1 — Choose Your Offer'}
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {OFFER_TYPES.map((offerId) => {
              const def = OFFER_CATALOG[offerId];
              const copy = def[lang];
              const active = selectedOffer === offerId;
              return (
                <button
                  key={offerId}
                  type="button"
                  onClick={() => onSelectOffer(offerId)}
                  className={`text-left p-3.5 border transition-all duration-300 ${
                    active
                      ? 'border-nordic-navy bg-nordic-navy text-white shadow-lg'
                      : 'border-slate-200 bg-slate-50/70 hover:border-nordic-gold text-nordic-navy'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-nordic-gold">
                      {copy.badge}
                    </span>
                  </div>
                  <div className="font-serif text-lg leading-snug mb-1">{copy.shortTitle}</div>
                  <div
                    className={`text-[11px] font-semibold mb-1 ${
                      active ? 'text-white' : 'text-nordic-navy'
                    }`}
                  >
                    {copy.priceLabel}
                  </div>
                  <p
                    className={`text-[11px] line-clamp-2 leading-relaxed ${
                      active ? 'text-white/75' : 'text-slate-500'
                    }`}
                  >
                    {copy.audience}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-nordic-navy">{activeOffer[lang].name}</strong>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-nordic-gold">
                {activeOffer[lang].vatNote}
              </span>
            </div>
            <p>{activeOffer[lang].scopeCap}</p>
          </div>

          <Button
            type="button"
            onClick={() => setStep(2)}
            className="w-full h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] transition-colors flex items-center justify-center gap-2"
          >
            {lang === 'da' ? 'Fortsæt til fotos & beskrivelse' : 'Continue to Photos & Scope'}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Step 2: Photos + Postal Code + Note */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {lang === 'da'
                ? 'Trin 2 — Fotos, postnummer & kort note'
                : 'Step 2 — Photos, Postal Code & Note'}
            </p>
            <span className="text-[10px] font-semibold text-nordic-navy bg-slate-100 px-2.5 py-1">
              {activeOffer[lang].shortTitle}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-nordic-gold" />
                {lang === 'da'
                  ? `Upload 1–4 fotos (${photos.length}/4)`
                  : `Upload 1–4 photos (${photos.length}/4)`}
              </label>
              <span className="text-[10px] text-slate-400">
                {activeOffer.requiresPhotos
                  ? lang === 'da'
                    ? 'Påkrævet (maks. 5 MB)'
                    : 'Required (max 5 MB each)'
                  : lang === 'da'
                  ? 'Valgfrit for aftaler'
                  : 'Optional for retainers'}
              </span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/heic"
              multiple
              onChange={(e) => handleFilesSelected(e.target.files)}
              className="hidden"
              id="intake-photo-input"
            />

            <label
              htmlFor="intake-photo-input"
              className="flex flex-col items-center justify-center gap-1.5 border border-dashed border-slate-300 bg-slate-50/60 hover:border-nordic-gold hover:bg-nordic-gold/5 transition-colors p-4 cursor-pointer text-center"
            >
              <Upload className="w-5 h-5 text-nordic-gold" />
              <span className="text-xs font-medium text-nordic-navy">
                {lang === 'da'
                  ? 'Klik for at vælge fotos af rum, vægge eller opgaver'
                  : 'Click to select photos of rooms, walls, or fixtures'}
              </span>
              <span className="text-[10px] text-slate-400">JPEG, PNG, WebP, HEIC</span>
            </label>

            {photos.length > 0 && (
              <div className="grid grid-cols-4 gap-2 mt-2.5">
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="relative aspect-square border border-slate-200 overflow-hidden bg-slate-100"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.file.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      className="absolute top-1 right-1 w-5 h-5 bg-nordic-navy/80 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                      aria-label={`Remove ${photo.file.name}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="intake-postal-code"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy flex items-center gap-1.5 mb-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-nordic-gold" />
              {lang === 'da' ? 'Postnummer' : 'Postal Code'}
            </label>
            <Input
              id="intake-postal-code"
              type="text"
              inputMode="numeric"
              maxLength={4}
              placeholder="2100, 2900, 1000..."
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="h-11 rounded-none border-slate-200 bg-slate-50/50 text-sm"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {PRIORITY_ZONES.map((zone) => (
                <button
                  key={zone.code}
                  type="button"
                  onClick={() => setPostalCode(zone.code)}
                  className={`text-[10px] px-2 py-0.5 border transition-colors ${
                    postalCode === zone.code
                      ? 'bg-nordic-navy text-white border-nordic-navy'
                      : 'bg-white text-slate-500 border-slate-200 hover:border-nordic-gold'
                  }`}
                >
                  {zone.code} {zone.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="intake-description"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1.5"
            >
              {lang === 'da'
                ? 'Kort beskrivelse (dansk eller engelsk)'
                : 'Short note (English or Danish)'}
            </label>
            <textarea
              id="intake-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                lang === 'da'
                  ? 'F.eks. opsætning af 65" TV på betonvæg, 3 gardinstænger og 1 PAX-skab i Nordhavn...'
                  : 'E.g. mount 65" TV on concrete wall, 3 curtain rails, 1 IKEA PAX assembly in Nordhavn...'
              }
              className="w-full p-3 rounded-none border border-slate-200 bg-slate-50/50 text-sm focus:border-nordic-gold focus:outline-none"
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setStep(1)}
              className="h-12 px-4 rounded-none border-slate-200 text-nordic-navy"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              onClick={handleNextFromStep2}
              className="flex-1 h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] transition-colors flex items-center justify-center gap-2"
            >
              {lang === 'da' ? 'Næste: Kontaktoplysninger' : 'Next: Contact Details'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Contact Info, Billing Mode & Partner Code */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              {lang === 'da'
                ? 'Trin 3 — Modtag dit tilbud'
                : 'Step 3 — Receive Your Quote'}
            </p>
            <span className="text-[10px] font-semibold text-nordic-navy bg-slate-100 px-2.5 py-1">
              {postalCode} · {photos.length} {lang === 'da' ? 'fotos' : 'photos'}
            </span>
          </div>

          <div>
            <label
              htmlFor="intake-name"
              className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1"
            >
              {lang === 'da' ? 'Navn / Virksomhed' : 'Name / Company'}
            </label>
            <Input
              id="intake-name"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder={lang === 'da' ? 'Dit navn eller kontor' : 'Your name or company'}
              className="h-10 rounded-none border-slate-200 bg-slate-50/50 text-sm"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="intake-email"
                className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1"
              >
                E-mail
              </label>
              <Input
                id="intake-email"
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@company.com"
                className="h-10 rounded-none border-slate-200 bg-slate-50/50 text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="intake-phone"
                className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1"
              >
                {lang === 'da' ? 'Telefon (valgfri v. e-mail)' : 'Phone (optional w/ email)'}
              </label>
              <Input
                id="intake-phone"
                type="tel"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                placeholder="+45 71 87 33 67"
                className="h-10 rounded-none border-slate-200 bg-slate-50/50 text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="intake-billing-mode"
                className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy block mb-1"
              >
                {lang === 'da' ? 'Fakturering / Moms' : 'Billing & VAT'}
              </label>
              <select
                id="intake-billing-mode"
                value={billingMode}
                onChange={(e) => setBillingMode(e.target.value as BillingMode)}
                className="w-full h-10 px-2.5 border border-slate-200 bg-slate-50/50 text-xs"
              >
                <option value="b2c_inkl_moms">
                  {lang === 'da'
                    ? 'Privat / Relocation-tilskud (inkl. moms)'
                    : 'Private / Settling-in grant (inkl. moms)'}
                </option>
                <option value="b2b_ekskl_moms">
                  {lang === 'da'
                    ? 'Virksomhed / Bureau / Udlejer (ekskl. moms)'
                    : 'Company / DSP / Landlord (ekskl. moms)'}
                </option>
              </select>
            </div>
            <div>
              <label
                htmlFor="intake-partner-code"
                className="text-[10px] font-bold uppercase tracking-widest text-nordic-navy flex items-center gap-1 mb-1"
              >
                <Tag className="w-3 h-3 text-nordic-gold" />
                {lang === 'da' ? 'Relocation-kode (valgfri)' : 'Partner Code (optional)'}
              </label>
              <Input
                id="intake-partner-code"
                value={partnerCode}
                onChange={(e) => setPartnerCode(e.target.value)}
                placeholder="RELO-CPH"
                className="h-10 rounded-none border-slate-200 bg-slate-50/50 text-xs uppercase"
              />
            </div>
          </div>

          {partnerCode.trim().length >= 3 && (
            <div className="bg-nordic-navy text-white p-3 text-[11px] flex items-center gap-2 border border-nordic-gold/40">
              <Sparkles className="w-4 h-4 text-nordic-gold shrink-0" />
              <span>
                {lang === 'da'
                  ? `Partnerkode ${partnerCode.trim().toUpperCase()} aktiv: Prioriteret 48-timers tid + gratis fotorapport ved aflevering.`
                  : `Partner Priority Code ${partnerCode.trim().toUpperCase()} active: Guaranteed 48h slot + free Handover Photo Dossier.`}
              </span>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 p-3 flex items-start gap-2.5 text-[11px] text-slate-600">
            <ShieldCheck className="w-4 h-4 text-nordic-gold shrink-0 mt-0.5" />
            <span>
              {lang === 'da'
                ? 'Alle fotos gemmes privat og gennemgås før endeligt tilbud sendes (CVR: 45009769). Autoriseret el/VVS flagges automatisk.'
                : 'Photos are stored privately and reviewed before issuing a final quote (CVR: 45009769). Authorized Danish el/VVS rules are checked automatically.'}
            </span>
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => setStep(2)}
              className="h-12 px-4 rounded-none border-slate-200 text-nordic-navy"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] transition-colors"
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin mx-auto" />
              ) : lang === 'da' ? (
                'Send til 15-min. tilbud'
              ) : (
                'Submit for 15-Min Quote'
              )}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
