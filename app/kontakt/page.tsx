import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Kontakt() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h1 className="text-5xl font-bold text-nordic-navy mb-8">Kontakt os</h1>
            <p className="text-xl text-slate-600 mb-12">
              Har du spørgsmål til vores tjenester eller brug for et uforpligtende tilbud?
              Vi sidder klar til at hjælpe dig.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-nordic-blue/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-nordic-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-nordic-navy">Ring til os</h4>
                  <p className="text-slate-600">+45 70 20 30 40</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-nordic-blue/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-nordic-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-nordic-navy">Send en mail</h4>
                  <p className="text-slate-600">kontakt@nordichandyman.dk</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-nordic-blue/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-nordic-blue" />
                </div>
                <div>
                  <h4 className="font-bold text-nordic-navy">Besøg os</h4>
                  <p className="text-slate-600">Håndværkervej 1, 2100 København Ø</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-nordic-navy">Navn</label>
                  <Input placeholder="Dit navn" className="rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-nordic-navy">E-mail</label>
                  <Input placeholder="din@email.dk" className="rounded-xl h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-nordic-navy">Besked</label>
                <textarea
                  className="w-full min-h-[150px] p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-nordic-blue/20"
                  placeholder="Hvordan kan vi hjælpe?"
                ></textarea>
              </div>
              <Button className="w-full h-14 bg-nordic-navy text-white font-bold rounded-xl text-lg hover:bg-nordic-blue">
                Send besked
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
