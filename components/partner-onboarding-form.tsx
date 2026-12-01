'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/components/language-provider';
import type { Language } from '@/lib/offers';

export function PartnerOnboardingForm({ forcedLang }: { forcedLang?: Language }) {
  const { lang: contextLang } = useLanguage();
  const lang = forcedLang ?? contextLang;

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

  if (assignedCode) {
    return (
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
          <Link href={`/?offer=move_in&partner=${encodeURIComponent(assignedCode)}#quote-intake`} className="flex-1">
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
    );
  }

  return (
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
  );
}
