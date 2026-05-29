'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CircleCheck as CheckCircle2, CircleHelp as HelpCircle, Clock } from 'lucide-react';

const serviceCategories = [
  {
    name: 'Aging-in-Place',
    services: [
      { name: 'Bathroom Safety Installation', price: '850 kr/hr', includes: ['Grab bars', 'Safety rails', 'Non-slip mats'] },
      { name: 'Walk-in Shower Conversion', price: '950 kr/hr', includes: ['Shower bench', 'Handheld shower', 'Waterproofing'] },
      { name: 'Stair Lift Installation', price: '1,200 kr/hr', includes: ['Installation', 'Safety testing', 'User training'] },
      { name: 'Doorway Widening', price: '950 kr/hr', includes: ['Door modification', 'Reframing', 'Finish work'] },
      { name: 'Grab Bar Installation', price: '750 kr/hr', includes: ['Wall reinforcement', 'Multiple bars', 'Placement consultation'] },
    ],
  },
  {
    name: 'Eco-Handyman',
    services: [
      { name: 'Heat Pump Installation', price: '1,100 kr/hr', includes: ['Mounting', 'Electrical connection', 'Testing'] },
      { name: 'Solar Panel Preparation', price: '900 kr/hr', includes: ['Roof assessment', 'Structural prep', 'Electrical routing'] },
      { name: 'Insulation Upgrade', price: '750 kr/hr', includes: ['Material installation', 'Vapor barrier', 'Air sealing'] },
      { name: 'Energy Audit', price: '1,500 kr fixed', includes: ['Full assessment', 'Report', 'Recommendations'] },
      { name: 'Smart Thermostat Setup', price: '600 kr/hr', includes: ['Installation', 'Configuration', 'App setup'] },
    ],
  },
  {
    name: 'Standard Gigs',
    services: [
      { name: 'IKEA Assembly', price: '450 kr/hr', includes: ['Assembly', 'Placement', 'Clean-up'] },
      { name: 'Interior Painting', price: '500 kr/hr', includes: ['Surface prep', 'Painting', 'Clean-up'] },
      { name: 'Garden Maintenance', price: '400 kr/hr', includes: ['Lawn care', 'Pruning', 'Weeding'] },
      { name: 'Appliance Repair', price: '650 kr/hr', includes: ['Diagnosis', 'Repair', 'Testing'] },
      { name: 'General Repairs', price: '550 kr/hr', includes: ['Assessment', 'Materials (minor)', 'Repair'] },
    ],
  },
];

const faqs = [
  {
    q: 'How are prices determined?',
    a: 'All our prices are hourly rates or fixed fees clearly listed. You\'ll receive a detailed estimate before any work begins. Final costs may vary based on actual time spent and materials used.',
  },
  {
    q: 'Is there a minimum booking time?',
    a: 'Yes, most services have a 2-hour minimum. This ensures our professionals can travel to and from your location while being fairly compensated for their time.',
  },
  {
    q: 'What materials are included?',
    a: 'Hourly rates cover labor only. Materials are charged separately and clearly itemized on your invoice. For small items like screws or tape, these may be included in the labor cost.',
  },
  {
    q: 'Can I get a fixed price quote?',
    a: 'Yes! For larger projects, we can provide a fixed-price quote after an initial assessment. This price will be guaranteed regardless of actual time spent.',
  },
  {
    q: 'Do these prices include the tax deduction?',
    a: 'No, the listed prices are the full labor cost. You\'ll receive 26% back on these labor costs through your Skat.dk tax deduction, making the effective cost lower.',
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg gradient-amber flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold text-slate-900">Hilfr</span>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link href="/services" className="text-sm font-medium text-slate-600 hover:text-slate-900">Services</Link>
                <Link href="/b2b" className="text-sm font-medium text-slate-600 hover:text-slate-900">For Businesses</Link>
                <Link href="/tax-savings" className="text-sm font-medium text-slate-600 hover:text-slate-900">Tax Savings</Link>
                <span className="text-sm font-medium text-slate-900">Pricing</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Log ind</Button>
              </Link>
              <Link href="/post-job">
                <Button size="sm" className="gradient-amber text-white border-0 hover:opacity-90">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-4 bg-slate-200 text-slate-700">Transparent Pricing</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Standardized Rates for Every Service
          </h1>
          <p className="text-lg text-slate-600 mb-6">
            No bidding wars. No hidden fees. Clear, standardized pricing for all home services.
          </p>

          {/* Tax savings banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-center gap-4 text-amber-800">
            <Clock className="w-5 h-5" />
            <span className="font-medium">Remember: All labor qualifies for 26% tax deduction</span>
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          {serviceCategories.map((category) => (
            <div key={category.name}>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">{category.name}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.services.map((service) => (
                  <Card key={service.name} className="border border-slate-200 hover:border-amber-300 hover:shadow-md transition-all">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="font-semibold text-slate-900">{service.name}</h3>
                        <Badge variant="secondary" className="bg-slate-900 text-white">
                          {service.price}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        {service.includes.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-sm text-slate-600">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <p className="text-xs text-slate-500">
                          Effective cost: {(parseFloat(service.price.replace(' kr/hr', '').replace(',', '')) * 0.74).toFixed(0)} kr/hr after 26% tax deduction
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">2-Hour Minimum</h3>
                <p className="text-sm text-slate-600">Most services require a minimum 2-hour booking.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">No Hidden Fees</h3>
                <p className="text-sm text-slate-600">Price you see is the price you pay. Plus materials if needed.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <HelpCircle className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">Fixed Quotes Available</h3>
                <p className="text-sm text-slate-600">Large projects? Request a guaranteed fixed price.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Pricing FAQ</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 gradient-hero text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to book?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Select your service and get matched with a verified professional.
          </p>
          <Link href="/post-job">
            <Button size="lg" className="gradient-amber text-white border-0">
              Book a Service
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-400">
          <p>2024 Hilfr ApS. CVR: 12 34 56 78. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
