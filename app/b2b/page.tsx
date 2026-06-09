'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, CircleCheck as CheckCircle2, Clock, Users, FileText, TrendingUp, Shield, Phone, Mail, MapPin } from 'lucide-react';

const features = [
  {
    icon: Building2,
    title: 'Multi-Property Dashboard',
    description: 'Track maintenance across your entire portfolio from a single, unified interface.',
  },
  {
    icon: Clock,
    title: 'Priority Scheduling',
    description: 'SLAs guarantee response times. Emergency jobs within 24 hours.',
  },
  {
    icon: TrendingUp,
    title: 'Bulk Tax Reporting',
    description: 'Consolidated monthly reports for all properties. Automatic Skat.dk integration.',
  },
  {
    icon: Users,
    title: 'Dedicated Account Manager',
    description: 'Personal point of contact for all your maintenance needs.',
  },
  {
    icon: FileText,
    title: 'Fixed Monthly Billing',
    description: 'Predictable costs with consolidated invoicing across properties.',
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: 'All work covered by our service guarantee and professional liability insurance.',
  },
];

const pricingTiers = [
  {
    name: 'Starter',
    properties: '5-15',
    price: 'Contact us',
    features: [
      'Multi-property dashboard',
      'Email support',
      'Standard SLAs',
      'Monthly reporting',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    properties: '15-50',
    price: 'Custom',
    features: [
      'Everything in Starter',
      'Dedicated account manager',
      'Priority scheduling',
      'Phone & email support',
      'Quarterly business reviews',
    ],
    cta: 'Talk to Sales',
    popular: true,
  },
  {
    name: 'Enterprise',
    properties: '50+',
    price: 'Custom',
    features: [
      'Everything in Professional',
      'Custom SLAs',
      'API integrations',
      'Dedicated support line',
      'Custom reporting',
      'Multi-user access',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const partners = [
  'Boligselskabet Sjælland',
  'Lejerbo Copenhagen',
  'AB Andelsbolig',
  'KAB',
  'FSB',
];

export default function B2BPage() {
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
                <span className="text-sm font-medium text-slate-900">For Businesses</span>
                <Link href="/tax-savings" className="text-sm font-medium text-slate-600 hover:text-slate-900">Tax Savings</Link>
                <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">Pricing</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Log ind</Button>
              </Link>
              <Button size="sm" className="gradient-amber text-white border-0 hover:opacity-90">
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 gradient-hero text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/10 text-white border-white/20">Enterprise Solutions</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Managed Maintenance for Property Portfolios
              </h1>
              <p className="text-lg text-slate-300 mb-8">
                Streamline operations across your entire property portfolio. Guaranteed SLAs, bulk tax reporting, and a dedicated account manager.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="gradient-amber text-white border-0">
                  Request Enterprise Demo
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                  Download Brochure
                </Button>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Portfolio Overview</h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900">47</div>
                    <div className="text-xs text-slate-500">Properties</div>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-600">98%</div>
                    <div className="text-xs text-slate-500">SLA Met</div>
                  </div>
                  <div className="text-center p-3 bg-amber-50 rounded-lg">
                    <div className="text-2xl font-bold text-amber-600">-45k</div>
                    <div className="text-xs text-slate-500">Tax Saved</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { name: 'Strandvejen 45', status: 'In Progress', color: 'bg-blue-100 text-blue-700' },
                    { name: 'Nybrogade 12', status: 'Scheduled', color: 'bg-amber-100 text-amber-700' },
                    { name: 'Kongens Nytorv 8', status: 'Pending', color: 'bg-slate-100 text-slate-700' },
                  ].map((p) => (
                    <div key={p.name} className="flex items-center justify-between py-2 px-3 hover:bg-slate-50 rounded">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700">{p.name}</span>
                      </div>
                      <Badge className={p.color}>{p.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-12 px-4 border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-slate-500 mb-6">Trusted by Denmark&apos;s leading property managers</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner) => (
              <div key={partner} className="text-slate-400 font-semibold text-lg hover:text-slate-600 transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for Property Managers</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to manage maintenance efficiently across multiple properties.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-amber-100 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-amber-600" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Plans for Every Portfolio</h2>
            <p className="text-lg text-slate-600">Flexible pricing based on your property count.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`border-0 shadow-sm relative ${tier.popular ? 'ring-2 ring-amber-400' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-amber text-white border-0">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-8 pt-10">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{tier.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{tier.properties} properties</p>
                  <div className="text-3xl font-bold text-slate-900 mb-6">{tier.price}</div>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${tier.popular ? 'gradient-amber text-white border-0' : ''}`}
                    variant={tier.popular ? 'default' : 'outline'}
                  >
                    {tier.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to streamline your maintenance?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Get in touch with our enterprise team for a personalized demo.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" />
              <span>+45 33 12 34 56</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-5 h-5" />
              <span>b2b@hilfr.dk</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto text-center text-sm text-slate-400">
          <p>2024 Hilfr ApS. CVR: 12 34 56 78. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
