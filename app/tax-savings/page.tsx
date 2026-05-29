'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calculator, FileCheck, CreditCard, CircleCheck as CheckCircle2, TrendingUp, CircleHelp as HelpCircle, ArrowRight } from 'lucide-react';

const faqs = [
  {
    q: 'What is the Danish Servicefradrag?',
    a: 'The Servicefradrag is a tax deduction that allows Danish homeowners to deduct 26% of labor costs for home services from their taxable income. This includes handyman services, cleaning, gardening, and home improvements.',
  },
  {
    q: 'Does Hilfr handle the Skat reporting automatically?',
    a: 'Yes! When you pay through Hilfr, we automatically separate labor costs from materials and report the deduction directly to Skat.dk. You don\'t need to fill out any forms or keep receipts.',
  },
  {
    q: 'What services qualify for the deduction?',
    a: 'All labor costs for home services qualify, including: handyman work, painting, plumbing, electrical work, gardening, cleaning, and home improvements like heat pump or solar panel installation.',
  },
  {
    q: 'Do materials qualify for the deduction?',
    a: 'No, only labor costs qualify. Materials are not deductible. That\'s why our invoices clearly separate labor from materials, ensuring you get the maximum possible deduction.',
  },
  {
    q: 'How much can I save?',
    a: 'If you spend 10,000 kr on labor, you\'ll save 2,600 kr on your taxes. The average Hilfr customer saves 3,200 kr per year in tax deductions.',
  },
  {
    q: 'When will the deduction appear in my tax assessment?',
    a: 'We submit reports monthly to Skat.dk. Your deduction will appear on your next årsopgørelse (annual tax assessment) from Skat.',
  },
];

const steps = [
  {
    icon: CreditCard,
    title: 'Pay Through Hilfr',
    description: 'Pay for your service via MobilePay, card, or bank transfer.',
  },
  {
    icon: Calculator,
    title: 'Automatic Calculation',
    description: 'We separate labor costs from materials in your invoice.',
  },
  {
    icon: FileCheck,
    title: 'Skat Reporting',
    description: 'We report your deduction directly to Skat.dk within 7 days.',
  },
];

export default function TaxSavingsPage() {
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
                <span className="text-sm font-medium text-slate-900">Tax Savings</span>
                <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900">Pricing</Link>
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
      <section className="pt-32 pb-16 px-4 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-amber-200 text-amber-800">Servicefradrag</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Save 26% on Home Services Automatically
              </h1>
              <p className="text-lg text-slate-600 mb-8">
                Danish homeowners can deduct 26% of labor costs from their taxes. Hilfr handles all the paperwork and reports directly to Skat.dk.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/post-job">
                  <Button size="lg" className="gradient-amber text-white border-0">
                    Start Saving Now
                  </Button>
                </Link>
                <Link href="#how-it-works">
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Your Savings Calculator</h2>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Total Job Cost</span>
                  <span className="font-semibold text-slate-900">15,000 kr</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Labor Portion (deductible)</span>
                  <span className="font-semibold text-slate-900">10,000 kr</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Materials (not deductible)</span>
                  <span className="font-semibold text-slate-900">5,000 kr</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Skat Deduction (26% of labor)</span>
                  <span className="font-bold text-emerald-600">- 2,600 kr</span>
                </div>
                <div className="flex justify-between py-4 bg-emerald-50 rounded-lg px-4 -mx-4">
                  <span className="font-bold text-slate-900">Your Actual Cost</span>
                  <span className="font-bold text-xl text-emerald-600">12,400 kr</span>
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Based on Danish Servicefradrag. Deduction is 26% of labor costs, not materials.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">26%</div>
              <div className="text-slate-600">Tax Deduction Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">3,200 kr</div>
              <div className="text-slate-600">Average Annual Savings</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">100%</div>
              <div className="text-slate-600">Automatically Reported</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We handle everything. Just pay through Hilfr and we report to Skat automatically.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <div key={step.title} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-amber-600" />
                  </div>
                  <div className="text-amber-600 font-bold text-lg mb-2">{idx + 1}</div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <ArrowRight className="hidden md:block absolute top-12 -right-8 w-16 h-8 text-slate-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Invoice */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Tax-Compliant Invoices</h2>
              <p className="text-lg text-slate-600 mb-6">
                Every Hilfr invoice clearly separates labor from materials, making it easy for Skat to verify your deduction. No additional paperwork needed.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Labor & Materials Separated</p>
                    <p className="text-slate-600">CVR-compliant invoices with separate line items.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Automatic Skat Reporting</p>
                    <p className="text-slate-600">System-to-system API integration. No manual entry.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Digital Archive</p>
                    <p className="text-slate-600">All invoices stored securely in your dashboard.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
                <span className="font-semibold">Invoice #INV-2024-042</span>
                <Badge className="bg-emerald-500">Paid</Badge>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Date</span>
                  <span className="text-slate-900">March 15, 2024</span>
                </div>
                <hr className="border-slate-200" />
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-slate-500">
                      <td className="pb-2">Description</td>
                      <td className="text-right pb-2">Amount</td>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-2 text-slate-900">Labor: Heat Pump Installation (4h)</td>
                      <td className="text-right py-2 text-slate-900">4,400 kr</td>
                    </tr>
                    <tr>
                      <td className="py-2 text-slate-600">Materials: Pipe fittings, cables</td>
                      <td className="text-right py-2 text-slate-600">1,600 kr</td>
                    </tr>
                    <tr className="bg-amber-50 -mx-6 px-6">
                      <td className="py-2 font-medium text-amber-900">
                        Tax Deductible (26% of 4,400 kr)
                      </td>
                      <td className="text-right py-2 font-medium text-amber-700">
                        - 1,144 kr
                      </td>
                    </tr>
                    <tr className="bg-slate-50 -mx-6 px-6">
                      <td className="py-3 font-bold text-slate-900">Total</td>
                      <td className="text-right py-3 font-bold text-slate-900">6,000 kr</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-bold text-emerald-600">Actual Cost After Deduction</td>
                      <td className="text-right py-2 font-bold text-emerald-600">4,856 kr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <HelpCircle className="w-12 h-12 mx-auto mb-4 text-amber-600" />
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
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
          <h2 className="text-3xl font-bold mb-4">Start Saving Today</h2>
          <p className="text-lg text-slate-300 mb-8">
            Book your first service and enjoy automatic tax deductions.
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
