'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Leaf, Wrench, ChevronRight, CircleCheck as CheckCircle2, MapPin, Search } from 'lucide-react';

const serviceCategories = [
  {
    name: 'Aging-in-Place',
    slug: 'aging-in-place',
    icon: Heart,
    color: 'bg-rose-50 text-rose-600 border-rose-200',
    description: 'Safe and accessible home modifications for independent living. Our specialists help seniors age gracefully at home.',
    services: [
      { name: 'Bathroom Safety Installation', price: '850 kr/hour' },
      { name: 'Walk-in Shower Conversion', price: '950 kr/hour' },
      { name: 'Stair Lift Installation', price: '1,200 kr/hour' },
      { name: 'Doorway Widening', price: '950 kr/hour' },
      { name: 'Grab Bar Installation', price: '750 kr/hour' },
      { name: 'Non-Slip Flooring', price: '800 kr/hour' },
    ],
    image: 'https://images.pexels.com/photos/4992834/pexels-photo-4992834.jpeg?auto=compress&cs=tinysrgb&w=600',
    features: [
      'MitID-verified professionals',
      'Free safety assessment',
      '26% tax deduction on labor',
      'Senior-friendly pricing',
    ],
  },
  {
    name: 'Eco-Handyman',
    slug: 'eco-handyman',
    icon: Leaf,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    description: 'Green energy solutions for your home. Reduce your carbon footprint and energy bills with our eco-specialists.',
    services: [
      { name: 'Heat Pump Installation', price: '1,100 kr/hour' },
      { name: 'Solar Panel Preparation', price: '900 kr/hour' },
      { name: 'Insulation Upgrade', price: '750 kr/hour' },
      { name: 'Energy Audit', price: '1,500 kr fixed' },
      { name: 'LED Lighting Conversion', price: '500 kr/hour' },
      { name: 'Smart Thermostat Setup', price: '600 kr/hour' },
    ],
    image: 'https://images.pexels.com/photos/9832732/pexels-photo-9832732.jpeg?auto=compress&cs=tinysrgb&w=600',
    features: [
      'Certified eco-installers',
      'Energy savings guarantee',
      '26% tax deduction on labor',
      'Flexible financing available',
    ],
  },
  {
    name: 'Standard Gigs',
    slug: 'standard-gigs',
    icon: Wrench,
    color: 'bg-slate-50 text-slate-600 border-slate-200',
    description: 'Everyday home services at transparent prices. From IKEA assembly to painting, we\'ve got you covered.',
    services: [
      { name: 'IKEA Assembly', price: '450 kr/hour' },
      { name: 'Interior Painting', price: '500 kr/hour' },
      { name: 'Garden Maintenance', price: '400 kr/hour' },
      { name: 'Appliance Repair', price: '650 kr/hour' },
      { name: 'Furniture Repair', price: '500 kr/hour' },
      { name: 'General Repairs', price: '550 kr/hour' },
    ],
    image: 'https://images.pexels.com/photos/4963477/pexels-photo-4963477.jpeg?auto=compress&cs=tinysrgb&w=600',
    features: [
      'Background-checked pros',
      'Transparent pricing',
      '26% tax deduction on labor',
      'Satisfaction guaranteed',
    ],
  },
];

export default function ServicesPage() {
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
                <span className="text-sm font-medium text-slate-900">Services</span>
                <Link href="/b2b" className="text-sm font-medium text-slate-600 hover:text-slate-900">For Businesses</Link>
                <Link href="/tax-savings" className="text-sm font-medium text-slate-600 hover:text-slate-900">Tax Savings</Link>
                <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">Pricing</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/pro" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900">
                Work as a Pro
              </Link>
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
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-amber-100 text-amber-700">All Services</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Professional Home Services
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            From aging-in-place modifications to eco-friendly installations. All labor qualifies for 26% automatic tax deduction.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto bg-white rounded-xl p-2 shadow-sm border border-slate-200 flex gap-2">
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Enter your postal code"
                className="w-full pl-10 pr-4 py-2 text-slate-900 rounded-lg focus:outline-none"
              />
            </div>
            <Button className="gradient-amber text-white border-0">
              <Search className="w-5 h-5 mr-2" /> Find Services
            </Button>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          {serviceCategories.map((category, idx) => (
            <div key={category.slug} className="space-y-8">
              <div className="grid lg:grid-cols-2 gap-8 items-start">
                {/* Image */}
                <div className={`relative rounded-2xl overflow-hidden ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${category.color} border mb-3`}>
                      <category.icon className="w-5 h-5" />
                      <span className="font-semibold">{category.name}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">{category.name}</h2>
                  <p className="text-lg text-slate-600 mb-6">{category.description}</p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm">1</span>
                        Services
                      </h4>
                      <ul className="space-y-2">
                        {category.services.map((s) => (
                          <li key={s.name} className="flex justify-between text-sm">
                            <span className="text-slate-700">{s.name}</span>
                            <span className="text-slate-500">{s.price}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-sm text-amber-700">2</span>
                        Benefits
                      </h4>
                      <ul className="space-y-2">
                        {category.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link href="/post-job">
                    <Button className="gradient-amber text-white border-0">
                      Book {category.name} Service
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>

              {idx < serviceCategories.length - 1 && (
                <div className="border-b border-slate-200" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 gradient-hero text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Book your service today and save 26% on labor costs with automatic tax reporting.
          </p>
          <Link href="/post-job">
            <Button size="lg" className="gradient-amber text-white border-0">
              Post a Job Now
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
