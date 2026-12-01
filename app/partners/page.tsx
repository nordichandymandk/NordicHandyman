'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';

export default function PartnersPage() {
  const { lang } = useLanguage();
  const [agencyName, setAgencyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState<'1-4' | '5-10' | '11-20' | '20+'>('5-10');
  const [preferredCode, setPreferredCode] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assignedCode, setAssignedCode] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agencyName,
          contactName,
          contactEmail,
          contactPhone,
          monthlyVolume,
          preferredCode,
          notes,
          language: lang,
        }),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        assignedCode?: string;
        error?: string;
      };
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Submission failed');
      }
      setAssignedCode(result.assignedCode || 'PARTNER-READY');
      toast.success(
        lang === 'da'
          ? 'Partneransøgning modtaget! Vi sender aftale og kode med det samme.'
          : 'Partner request received! We will email your agreement and booking code shortly.'
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : lang === 'da'
          ? 'Kunne ikke sende ansøgning.'
          : 'Could not submit partner request.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-24">
      {/* Hero */}
      <section className="bg-nordic-navy text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-5">
              {lang === 'da'
                ? 'B2B2C Relocation & Expat Partnerprogram'
                : 'B2B2C Relocation & Expat Partner Program'}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] mb-6">
              {lang === 'da'
                ? 'Din faste tosprogede håndværkspartner til Københavns relocation-bureauer & HR'
                : 'Your Bilingual Settling-In & Flyttesyn Partner for Greater Copenhagen'}
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed mb-8 max-w-2xl">
              {lang === 'da'
                ? 'Vi hjælper Destination Service Providers (DSPs), internationale HR-afdelinger og tilflyttere omkring Nordhavn, Hellerup, Frederiksberg og Lyngby med fastprispakker, 48–72 timers SLA og fotodokumenteret aflevering.'
                : 'Designed for Copenhagen Destination Service Providers (DSPs), corporate HR desks, and incoming international staff (including Nordhavn/UN City, Frederiksberg, Hellerup & Lyngby). Fixed pricing, 48–72h turnaround, and photo-verified completion reports.'}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-xs">
              <div>
                <div className="font-serif text-2xl text-nordic-gold">48–72h</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Garanteret Move-In / Flyttesyn SLA'
                    : 'Guaranteed Move-In / Move-Out SLA'}
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-nordic-gold">10%</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Partner-henvisningshonorar el. rabatkode'
                    : 'Partner referral fee or client priority code'}
                </div>
              </div>
              <div>
                <div className="font-serif text-2xl text-nordic-gold">EN / DA</div>
                <div className="text-white/70">
                  {lang === 'da'
                    ? 'Faktura til expat-tilskud el. bureau'
                    : 'Settling-in grant or B2B agency billing'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-nordic-navy p-8 shadow-2xl border border-nordic-gold/30">
            {assignedCode ? (
              <div>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  {lang === 'da' ? 'Partnerkode reserveret' : 'Partner Code Reserved'}
                </div>
                <h2 className="font-serif text-3xl mb-3">
                  {lang === 'da' ? 'Klar til første opgave' : 'Ready for Priority Dispatch'}
                </h2>
                <p className="text-sm text-slate-600 mb-5">
                  {lang === 'da'
                    ? 'Brug denne partnerkode direkte i Photo-to-Quote formularen eller videresend til jeres konsulenter og tilflyttere:'
                    : 'Share this booking code with your consultants or incoming assignees in our Photo-to-Quote widget:'}
                </p>
                <div className="bg-slate-100 border border-slate-200 p-4 font-mono text-lg font-bold text-center tracking-wider mb-6">
                  {assignedCode}
                </div>
                <div className="flex gap-3">
                  <Link href="/#quote-intake" className="flex-1">
                    <Button className="w-full h-11 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.2em]">
                      {lang === 'da' ? 'Book med kode' : 'Book with Code'}
                    </Button>
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAssignedCode(null)}
                    className="h-11 rounded-none"
                  >
                    {lang === 'da' ? 'Ny' : 'Reset'}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-nordic-gold">
                    {lang === 'da' ? 'Bliv Relocation Partner' : 'Partner Onboarding'}
                  </p>
                  <h2 className="font-serif text-2xl mt-1">
                    {lang === 'da'
                      ? 'Få prioriteret bookingkode & partneraftale'
                      : 'Request Priority Code & Partner SLA'}
                  </h2>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                    {lang === 'da' ? 'Bureau / Virksomhed' : 'Relocation Agency / HR Desk'}
                  </label>
                  <Input
                    required
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="Copenhagen Relocation Partner ApS"
                    className="h-10 rounded-none bg-slate-50 border-slate-200 text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                      {lang === 'da' ? 'Kontaktperson' : 'Contact Name'}
                    </label>
                    <Input
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Consultant name"
                      className="h-10 rounded-none bg-slate-50 border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                      {lang === 'da' ? 'Arbejdsmail' : 'Work Email'}
                    </label>
                    <Input
                      required
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="team@agency.dk"
                      className="h-10 rounded-none bg-slate-50 border-slate-200 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                      {lang === 'da' ? 'Opgaver pr. måned' : 'Est. Relocations / Mo'}
                    </label>
                    <select
                      value={monthlyVolume}
                      onChange={(e) =>
                        setMonthlyVolume(e.target.value as '1-4' | '5-10' | '11-20' | '20+')
                      }
                      className="w-full h-10 px-3 border border-slate-200 bg-slate-50 text-sm"
                    >
                      <option value="1-4">1–4 / mo</option>
                      <option value="5-10">5–10 / mo</option>
                      <option value="11-20">11–20 / mo</option>
                      <option value="20+">20+ / mo</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                      {lang === 'da' ? 'Ønsket kode (valgfri)' : 'Preferred Code (optional)'}
                    </label>
                    <Input
                      value={preferredCode}
                      onChange={(e) => setPreferredCode(e.target.value)}
                      placeholder="DSP-CPH-10"
                      className="h-10 rounded-none bg-slate-50 border-slate-200 text-sm uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest block mb-1">
                    {lang === 'da' ? 'Telefon & bemærkninger' : 'Phone & Billing Notes'}
                  </label>
                  <Input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+45 ..."
                    className="h-10 rounded-none bg-slate-50 border-slate-200 text-sm mb-2"
                  />
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'da'
                        ? 'F.eks. fakturering direkte til bureau (ekskl. moms) eller direkte til tilflytters relocation-tilskud...'
                        : 'E.g. direct settling-in grant invoicing or consolidated monthly agency billing...'
                    }
                    className="w-full p-2.5 border border-slate-200 bg-slate-50 text-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em]"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : lang === 'da' ? (
                    'Anmod om partneraftale'
                  ) : (
                    'Activate Partner Code'
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Why Agencies & Settling-In Programs Choose Us */}
      <section className="py-20 px-4 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-nordic-gold mb-3">
              {lang === 'da' ? 'Sådan fungerer B2B2C-modellen' : 'Built for Relocation Workflows'}
            </p>
            <h2 className="font-serif text-3xl md:text-5xl text-nordic-navy">
              {lang === 'da'
                ? 'Lavet til internationale tilflyttere, relocation-konsulenter & ejendomsansvarlige'
                : 'Eliminate Trade Delays Between Lease Signing and Move-In'}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-slate-200">
              <Clock className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da' ? '48–72t Move-In & Syn SLA' : '48–72h Move-In & Flyttesyn SLA'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Bookes omkring nøgleoverdragelse. Vi sender fast tilbud inden for 15 min. fra fotos og stiller med ét koordineret hold.'
                  : 'Scheduled around key-handover dates. Quotes are issued within 15 minutes from photos and executed in one coordinated visit.'}
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200">
              <Camera className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da' ? 'Fotodokumenteret Rapport' : 'Photo-Verified Handover Reports'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Konsulenten eller udlejer modtager før/efter-fotos ved afslutning — ideelt til dokumentation af flyttesyn og depositum.'
                  : 'Your relocation consultant receives before/after completion photos immediately on sign-off for smooth landlord & deposit records.'}
              </p>
            </div>

            <div className="bg-white p-8 border border-slate-200">
              <FileCheck2 className="w-8 h-8 text-nordic-gold mb-5" />
              <h3 className="font-serif text-2xl text-nordic-navy mb-2">
                {lang === 'da'
                  ? 'Tilskuds- & CVR-fakturering'
                  : 'Settling-In Grant & CVR Billing'}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {lang === 'da'
                  ? 'Udspecificeret faktura med dansk CVR (45009769), så udgiften nemt godkendes under expat settling-in grants (inkl. moms) eller B2B-aftaler (ekskl. moms).'
                  : 'Clean itemized PDF invoices (CVR: 45009769) ready for expat settling-in grant reimbursement (inkl. moms) or agency billing (ekskl. moms).'}
              </p>
            </div>
          </div>

          <div className="mt-12 bg-white border border-slate-200 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex gap-2 mt-1">
                <Globe className="w-5 h-5 text-nordic-gold" />
                <Building2 className="w-5 h-5 text-nordic-navy" />
                <ShieldCheck className="w-5 h-5 text-nordic-gold" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-nordic-navy">
                  {lang === 'da'
                    ? 'Har du en konkret lejlighed i Nordhavn, Østerbro, Frederiksberg eller Hellerup lige nu?'
                    : 'Have an incoming relocation in Nordhavn, Frederiksberg, Lyngby, or Hellerup today?'}
                </h3>
                <p className="text-sm text-slate-600">
                  {lang === 'da'
                    ? 'Start direkte med 1–4 fotos og evt. partnerkode i vores Photo-to-Quote flow.'
                    : 'Upload 1–4 photos directly in our Photo-to-Quote intake with optional partner code.'}
                </p>
              </div>
            </div>
            <Link href="/#quote-intake">
              <Button className="h-12 px-8 bg-nordic-navy text-white hover:bg-nordic-gold rounded-none text-[10px] font-bold uppercase tracking-[0.25em] shrink-0">
                {lang === 'da' ? 'Gå til Photo-to-Quote' : 'Go to Photo-to-Quote'}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
