import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function OmOs() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold text-nordic-navy mb-8">Om Nordic Handyman</h1>
          <p className="text-xl text-slate-600 mb-6">
            Nordic Handyman blev grundlagt med en mission om at gøre det nemmere for husejere at vedligeholde deres hjem.
            Vi ved, at en travl hverdag kan gøre det svært at nå de små reparationer og den løbende vedligeholdelse,
            som sikrer hjemmets værdi og din tryghed.
          </p>
          <p className="text-xl text-slate-600 mb-6">
            Vores team består af erfarne og dedikerede håndværkere, der sætter en ære i kvalitet og god service.
            Vi dækker hele Danmark og tilbyder alt fra små reparationer til større abonnementsløsninger.
          </p>
          <div className="relative h-96 rounded-3xl overflow-hidden my-12">
            <Image src="/images/Nordic Handyman.jpg" alt="Vores team" fill className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
