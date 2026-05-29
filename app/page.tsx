'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Shield, Clock, FileCheck, Star, MapPin, Leaf, Heart, Wrench, ChevronRight, Phone, Mail, Facebook, Linkedin, Instagram, CircleCheck as CheckCircle2, Users, Building2, TrendingUp, CreditCard, Calculator } from 'lucide-react';

const services = [
  {
    category: 'Aging-in-Place',
    slug: 'aging-in-place',
    icon: Heart,
    color: 'bg-rose-50 text-rose-600',
    description: 'Bathroom safety, stair lifts, doorway widening',
    items: ['Grab Bar Installation', 'Walk-in Shower Conversion', 'Stair Lifts', 'Doorway Widening'],
    image: 'https://images.pexels.com/photos/4992834/pexels-photo-4992834.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    category: 'Eco-Handyman',
    slug: 'eco-handyman',
    icon: Leaf,
    color: 'bg-emerald-50 text-emerald-600',
    description: 'Heat pump installation, solar panel prep, insulation',
    items: ['Heat Pump Installation', 'Solar Panel Prep', 'Insulation Upgrade', 'Energy Audit'],
    image: 'https://images.pexels.com/photos/9832732/pexels-photo-9832732.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    category: 'Standard Gigs',
    slug: 'standard-gigs',
    icon: Wrench,
    color: 'bg-slate-50 text-slate-600',
    description: 'IKEA assembly, painting, gardening, appliance repair',
    items: ['IKEA Assembly', 'Interior Painting', 'Garden Maintenance', 'Appliance Repair'],
    image: 'https://images.pexels.com/photos/4963477/pexels-photo-4963477.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

const testimonials = [
  {
    name: 'Mette Andersen',
    role: 'Homeowner, Copenhagen',
    content: 'The tax deduction was automatically processed. Saved me hours of paperwork and 2,400kr on my bathroom renovation.',
    rating: 5,
  },
  {
    name: 'Lars Petersen',
    role: 'Property Manager, Aarhus',
    content: 'Managing maintenance across 47 apartments has never been easier. The B2B dashboard is exceptional.',
    rating: 5,
  },
  {
    name: 'Sofie Nielsen',
    role: 'Senior Care, Odense',
    content: 'Mom can now safely use her bathroom. The aging-in-place specialist was professional and thorough.',
    rating: 5,
  },
];

const partners = [
  'Boligselskabet Sjelland', 'Lejerbo Copenhagen', 'AB Andelsbolig', 'KAB', 'FSB',
];

export default function Home() {
  const [postalCode, setPostalCode] = useState('');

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

      {/* Hero Section */}
      <section className="gradient-hero pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-medium">4.8 on Trustpilot</span>
                </div>
                <div className="flex items-center gap-1 bg-white/10 rounded-full px-3 py-1">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium">MitID Verified</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Expert Home Care.<br/>
                <span className="text-amber-400">Automatic Tax Savings.</span>
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-lg">
                Elite, vetted handymen for your home. We automatically report your 26% labor deduction to Skat.dk.
              </p>

              {/* Search Box */}
              <div className="bg-white rounded-2xl p-2 flex gap-2 max-w-xl">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Enter your postal code"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="pl-10 border-0 bg-slate-50 h-12 text-slate-900"
                  />
                </div>
                <Button size="lg" className="gradient-amber text-white border-0 h-12 px-8 hover:opacity-90">
                  <Search className="w-5 h-5 mr-2" />
                  Find a Pro
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Background-checked pros</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Transparent pricing</span>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/4963477/pexels-photo-4963477.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Professional handyman at work"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=100"
                      alt="Pro avatar"
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">Anders M., Eco-Hilfr Pro</p>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                        <span>4.9 (247 jobs)</span>
                      </div>
                    </div>
                    <Badge className="bg-emerald-100 text-emerald-700">Available</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Specialized Home Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From green energy transitions to aging-in-place modifications, our pros specialize in the future of the home.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0">
                  <div className="relative h-48">
                    <img
                      src={service.image}
                      alt={service.category}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-2`}>
                        <service.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{service.category}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <p className="text-slate-600 mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center text-amber-600 font-medium text-sm group-hover:gap-3 transition-all">
                      <span>Explore services</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Margin Highlights */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="overflow-hidden group">
              <div className="relative h-80">
                <img
                  src="https://images.pexels.com/photos/5864157/pexels-photo-5864157.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Heat pump installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-8">
                <Badge className="mb-4 bg-emerald-100 text-emerald-700">Eco-Handyman</Badge>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Heat Pump Installation</h3>
                <p className="text-slate-600 mb-4">
                  Professional air-to-water and air-to-air heat pump systems. Reduce your energy bills by up to 40%.
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">From 1,100 kr/hour</div>
                  <Button className="gradient-amber text-white border-0">Book Now</Button>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden group">
              <div className="relative h-80">
                <img
                  src="https://images.pexels.com/photos/4992834/pexels-photo-4992834.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Senior bathroom modification"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-8">
                <Badge className="mb-4 bg-rose-100 text-rose-700">Aging-in-Place</Badge>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Senior Bathroom Safety</h3>
                <p className="text-slate-600 mb-4">
                  Walk-in showers, grab bars, non-slip flooring. Safe and stylish modifications for independent living.
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-slate-500">From 850 kr/hour</div>
                  <Button className="gradient-amber text-white border-0">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Book in seconds. Get matched with verified pros. Pay with automatic tax reporting.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-amber-400" />
              </div>
              <div className="text-amber-400 font-bold text-5xl mb-2">1</div>
              <h3 className="text-xl font-bold mb-3">Book in Seconds</h3>
              <p className="text-slate-400">
                Describe your task and get a standardized, value-based price. No bidding wars, no surprises.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-amber-400" />
              </div>
              <div className="text-amber-400 font-bold text-5xl mb-2">2</div>
              <h3 className="text-xl font-bold mb-3">Top-Tier Talent</h3>
              <p className="text-slate-400">
                We match you with a background-checked, MitID-verified "Super Hilfr" professional.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-6">
                <FileCheck className="w-10 h-10 text-amber-400" />
              </div>
              <div className="text-amber-400 font-bold text-5xl mb-2">3</div>
              <h3 className="text-xl font-bold mb-3">Hands-Free Tax Credit</h3>
              <p className="text-slate-400">
                Pay via MobilePay/Card. We handle the Skat.dk reporting automatically. Save 26% on labor.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/post-job">
              <Button size="lg" className="gradient-amber text-white border-0 hover:opacity-90">
                Get Started Today
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Tax Savings Hub Teaser */}
      <section className="py-20 px-4 bg-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-amber-200 text-amber-800">Servicefradrag</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Save 26% Automatically on All Home Services
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Danish homeowners can deduct 26% of labor costs from their taxes. Hilfr automatically separates labor from materials and reports directly to Skat.dk.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Calculator className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Automatic Calculation</p>
                    <p className="text-slate-600">Invoices clearly separate labor costs for maximum deduction.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <FileCheck className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Direct Skat Reporting</p>
                    <p className="text-slate-600">System-to-system API integration with Skat.dk. Zero paperwork.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CreditCard className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">Save Thousands</p>
                    <p className="text-slate-600">Average homeowner saves 3,200kr per year in deductions.</p>
                  </div>
                </li>
              </ul>
              <Link href="/tax-savings">
                <Button variant="outline" className="border-amber-600 text-amber-600 hover:bg-amber-100">
                  Learn About Tax Savings
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Your Savings Example</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Total Job Cost</span>
                  <span className="font-semibold text-slate-900">15,000 kr</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Labor Portion</span>
                  <span className="font-semibold text-slate-900">10,000 kr</span>
                </div>
                <div className="flex justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Tax Deduction (26%)</span>
                  <span className="font-semibold text-emerald-600">-2,600 kr</span>
                </div>
                <div className="flex justify-between py-4 bg-amber-100 rounded-lg px-4 -mx-4">
                  <span className="font-bold text-slate-900">Your Actual Cost</span>
                  <span className="font-bold text-xl text-emerald-600">12,400 kr</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 mt-4">
                Based on Danish Servicefradrag regulations for home services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-slate-200 text-slate-700">For Property Managers</Badge>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Enterprise Solutions for Property Portfolios
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Managed SLAs for property managers, REITs, and institutional landlords. Track maintenance across dozens of properties from a single dashboard.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Multi-property dashboard view
                </li>
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Guaranteed SLAs with priority scheduling
                </li>
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Bulk tax deduction reporting
                </li>
                <li className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Fixed monthly billing and invoicing
                </li>
              </ul>
              <Link href="/b2b">
                <Button className="gradient-amber text-white border-0 hover:opacity-90">
                  <Building2 className="w-5 h-5 mr-2" />
                  Request Enterprise Demo
                </Button>
              </Link>
            </div>
            <div className="bg-slate-100 rounded-2xl p-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-slate-900">Portfolio Overview</h4>
                  <Badge className="bg-emerald-100 text-emerald-700">47 Properties</Badge>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <div className="text-2xl font-bold text-slate-900">12</div>
                    <div className="text-xs text-slate-500">Active Jobs</div>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-2xl font-bold text-emerald-600">98%</div>
                    <div className="text-xs text-slate-500">SLA Met</div>
                  </div>
                  <div className="text-center p-3 bg-amber-50 rounded-lg">
                    <div className="text-2xl font-bold text-amber-600">24h</div>
                    <div className="text-xs text-slate-500">Avg Response</div>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { name: 'Strandvejen 45', status: 'In Progress', color: 'bg-blue-100 text-blue-700' },
                    { name: 'Nybrogade 12', status: 'Scheduled', color: 'bg-amber-100 text-amber-700' },
                    { name: 'Kongens Nytorv 8', status: 'Pending', color: 'bg-slate-100 text-slate-700' },
                  ].map((prop) => (
                    <div key={prop.name} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-700">{prop.name}</span>
                      </div>
                      <Badge className={prop.color}>{prop.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Trusted by Danish Homeowners</h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 text-amber-500 fill-amber-500" />
                ))}
              </div>
              <span className="text-slate-600">4.8 on Trustpilot</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 mb-6">&ldquo;{testimonial.content}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                      <span className="font-semibold text-slate-600">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{testimonial.name}</p>
                      <p className="text-xs text-slate-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 px-4 border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm text-slate-500 mb-8">Trusted by Denmark&apos;s leading property managers</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {partners.map((partner) => (
              <div key={partner} className="text-slate-400 font-semibold text-lg hover:text-slate-600 transition-colors">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 gradient-hero text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-lg text-slate-300 mb-8">
            Book your first home service today and enjoy automatic tax savings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/post-job">
              <Button size="lg" className="gradient-amber text-white border-0 hover:opacity-90">
                Book a Service
              </Button>
            </Link>
            <Link href="/pro">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-slate-900">
                Work as a Pro
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg gradient-amber flex items-center justify-center">
                  <span className="text-white font-bold text-lg">H</span>
                </div>
                <span className="text-xl font-bold">Hilfr</span>
              </div>
              <p className="text-slate-400 text-sm mb-4">
                Expert home care with automatic tax savings. Serving Danish homeowners since 2024.
              </p>
              <div className="text-sm text-slate-400">
                <p>Hilfr ApS</p>
                <p>CVR: 12 34 56 78</p>
                <p>Sortedam Dossering 55</p>
                <p>2100 Copenhagen</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/services/aging-in-place" className="hover:text-white">Aging-in-Place</Link></li>
                <li><Link href="/services/eco-handyman" className="hover:text-white">Eco-Handyman</Link></li>
                <li><Link href="/services/standard-gigs" className="hover:text-white">Standard Gigs</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing Guide</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/b2b" className="hover:text-white">For Businesses</Link></li>
                <li><Link href="/tax-savings" className="hover:text-white">Tax Savings Hub</Link></li>
                <li><Link href="/pro" className="hover:text-white">Work as a Pro</Link></li>
                <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/cookies" className="hover:text-white">Cookie Policy</Link></li>
                <li><Link href="/gdpr" className="hover:text-white">GDPR Compliance</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">2024 Hilfr ApS. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="https://facebook.com" className="text-slate-400 hover:text-white" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" className="text-slate-400 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" className="text-slate-400 hover:text-white" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
