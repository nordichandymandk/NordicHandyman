import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ChevronLeft, CheckCircle2, Shield,
  Clock, Star, MapPin, Phone,
  MessageSquare, Calendar
} from 'lucide-react';

const serviceData: Record<string, any> = {
  'murer': {
    name: 'Murer',
    image: '/images/Brick layer.jpg',
    desc: 'Professionelt murerarbejde til både store og små projekter.',
    price: 'Fra 550 kr/time'
  },
  'toemrer': {
    name: 'Tømrer',
    image: '/images/Carpenter.jpg',
    desc: 'Alt inden for tømrerarbejde, fra reparationer til nybyg.',
    price: 'Fra 495 kr/time'
  },
  'rengoering': {
    name: 'Rengøring',
    image: '/images/Cleaner.jpg',
    desc: 'Grundig og effektiv rengøring af dit hjem eller kontor.',
    price: 'Fra 350 kr/time'
  },
  'elektriker': {
    name: 'Elektriker',
    image: '/images/Electrician.jpg',
    desc: 'Sikker el-installation og fejlfinding af autoriserede fagfolk.',
    price: 'Fra 650 kr/time'
  },
  'havearbejde': {
    name: 'Havearbejde',
    image: '/images/Gardner.jpg',
    desc: 'Vedligeholdelse af din have så den altid står skarpt.',
    price: 'Fra 400 kr/time'
  },
  'maler': {
    name: 'Maler',
    image: '/images/Painter.jpg',
    desc: 'Kvalitetsbevidst malerarbejde der giver dit hjem nyt liv.',
    price: 'Fra 450 kr/time'
  },
  'pudsearbejde': {
    name: 'Pudsearbejde',
    image: '/images/Plastering.jpg',
    desc: 'Perfekt finish på dine vægge med professionelt pudsearbejde.',
    price: 'Fra 500 kr/time'
  },
  'vvs': {
    name: 'VVS',
    image: '/images/VVS.jpg',
    desc: 'Autoriseret VVS-service til alt fra dryppende vandhaner til nye installationer.',
    price: 'Fra 675 kr/time'
  },
  'vinduespudser': {
    name: 'Vinduespudser',
    image: '/images/Window cleaner.jpg',
    desc: 'Krystalklare ruder hver gang med vores professionelle vinduespudsning.',
    price: 'Fra 300 kr/time'
  },
  'moebelsamling': {
    name: 'Møbelsamling',
    image: '/images/funiture assemby.jpg',
    desc: 'Vi samler dine nye møbler hurtigt og korrekt, så du slipper for besværet.',
    price: 'Fra 350 kr/time'
  },
  'flyttehjaelp': {
    name: 'Flyttehjælp',
    image: '/images/movers.jpg',
    desc: 'Sikker og effektiv flyttehjælp til din næste store flytning.',
    price: 'Fra 450 kr/time'
  },
};

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = serviceData[params.slug] || {
    name: 'Service',
    image: '/images/Nordic Handyman.jpg',
    desc: 'Professionel håndværkerservice til dit hjem.',
    price: 'Kontakt os for pris'
  };

  return (
    <div className="min-h-screen bg-nordic-gray">
      {/* Header */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-nordic-navy font-bold hover:text-nordic-blue transition-colors">
            <ChevronLeft className="w-5 h-5" />
            Tilbage til forsiden
          </Link>
          <Image
            src="/images/Nordic Handyman Logo.png"
            alt="Nordic Handyman"
            width={150}
            height={35}
            className="h-8 w-auto"
          />
          <div className="w-24 md:block hidden"></div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-nordic-navy mb-6">
                Professionel {service.name}
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-8">
                {service.desc} Vi tilbyder pålidelig og kvalitetsbevidst service til konkurrencedygtige priser. Vores team af erfarne fagfolk står klar til at hjælpe dig med din næste opgave.
              </p>

              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl mb-12">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover"
                />
              </div>

              <h2 className="text-3xl font-bold text-nordic-navy mb-6">Hvad vi tilbyder</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  'Erfarne og certificerede fagfolk',
                  'Gennemsigtige priser uden skjulte gebyrer',
                  '100% tilfredshedsgaranti',
                  'Hurtig og nem online booking',
                  'Fuldt forsikret arbejde',
                  'Altid punktlig fremmøde'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-2xl shadow-sm">
                    <CheckCircle2 className="w-6 h-6 text-nordic-blue shrink-0" />
                    <span className="font-semibold text-nordic-navy">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-nordic-navy text-white rounded-[3rem] p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-8">Hvordan det fungerer</h2>
              <div className="space-y-8">
                {[
                  { step: '1', title: 'Bestil online', text: 'Vælg din service og fortæl os lidt om opgaven.' },
                  { step: '2', title: 'Bliv matchet', text: 'Vi matcher dig med den bedste lokale håndværker til jobbet.' },
                  { step: '3', title: 'Arbejdet udføres', text: 'Vores pro kommer til din adresse og løser opgaven til din fulde tilfredshed.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-nordic-blue flex items-center justify-center text-2xl font-black shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-white/70">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Card className="rounded-[2.5rem] overflow-hidden shadow-2xl border-0">
                <CardContent className="p-8">
                  <div className="mb-8">
                    <p className="text-slate-500 font-bold uppercase tracking-wider mb-2">Prisestimat</p>
                    <p className="text-4xl font-black text-nordic-navy">{service.price}</p>
                  </div>

                  <div className="space-y-6 mb-8">
                    <div className="flex items-center gap-3 text-slate-600 font-medium">
                      <Shield className="w-5 h-5 text-nordic-blue" />
                      Certificerede håndværkere
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 font-medium">
                      <Calendar className="w-5 h-5 text-nordic-blue" />
                      Book tid direkte
                    </div>
                    <div className="flex items-center gap-3 text-slate-600 font-medium">
                      <Clock className="w-5 h-5 text-nordic-blue" />
                      Ankomst inden for 48 timer
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Button size="lg" className="w-full h-16 bg-nordic-navy hover:bg-nordic-blue text-xl font-bold rounded-2xl transition-all">
                      Book nu
                    </Button>
                    <Button size="lg" variant="outline" className="w-full h-16 border-2 border-nordic-navy text-nordic-navy hover:bg-nordic-gray text-xl font-bold rounded-2xl transition-all">
                      Kontakt os
                    </Button>
                  </div>

                  <div className="mt-8 pt-8 border-t border-slate-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative">
                            <Image src={`https://i.pravatar.cc/100?u=${i + params.slug}`} alt="Customer" fill />
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="flex text-amber-500">
                          {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                        <p className="text-xs font-bold text-slate-500">Baseret på 500+ anmeldelser</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
                  <MessageSquare className="w-6 h-6 text-nordic-blue mx-auto mb-2" />
                  <p className="text-xs font-bold text-nordic-navy">24/7 Support</p>
                </div>
                <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
                  <Shield className="w-6 h-6 text-nordic-blue mx-auto mb-2" />
                  <p className="text-xs font-bold text-nordic-navy">Sikker Betaling</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Teaser */}
      <section className="bg-white py-24 px-4 border-t border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-nordic-navy mb-8">Har du flere spørgsmål?</h2>
          <p className="text-xl text-slate-600 mb-10">
            Vores kundeservice sidder klar til at hjælpe dig med alt fra prisestimater til valg af den rette håndværker.
          </p>
          <div className="flex justify-center gap-8">
            <div className="flex items-center gap-3 text-nordic-navy font-bold text-xl">
              <Phone className="w-6 h-6 text-nordic-blue" />
              +45 12 34 56 78
            </div>
            <div className="flex items-center gap-3 text-nordic-navy font-bold text-xl">
              <Star className="w-6 h-6 text-nordic-blue" />
              Se vores Trustpilot
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
