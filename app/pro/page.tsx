'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUser, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';
import { Calendar, Briefcase, CreditCard, Star, MapPin, Clock, User, TrendingUp, FileCheck, Shield, CircleCheck as CheckCircle2, Upload, Phone, Mail, ArrowRight } from 'lucide-react';

const availableJobs = [
  {
    id: '1',
    title: 'Bathroom Safety Installation',
    category: 'Aging-in-Place',
    address: 'Sortedam Dossering 55, 2100 Copenhagen',
    distance: '2.3 km',
    budget: '8,000-10,000 kr',
    posted: '2 hours ago',
    urgency: 'normal',
  },
  {
    id: '2',
    title: 'Heat Pump Consultation',
    category: 'Eco-Handyman',
    address: ' Østerbrogade 120, 2100 Copenhagen',
    distance: '4.1 km',
    budget: '1,000-1,500 kr',
    posted: '5 hours ago',
    urgency: 'urgent',
  },
  {
    id: '3',
    title: 'IKEA PAX Assembly',
    category: 'Standard Gigs',
    address: 'Vesterbrogade 88, 1620 Copenhagen',
    distance: '1.8 km',
    budget: '2,000-2,500 kr',
    posted: '1 day ago',
    urgency: 'normal',
  },
];

const upcomingJobs = [
  {
    id: '4',
    title: 'Kitchen Cabinet Repair',
    customer: 'Mette A.',
    address: 'Nybrogade 12, 1200 Copenhagen',
    date: '2024-03-18',
    time: '10:00 - 12:00',
    status: 'confirmed',
    payout: 2400,
  },
  {
    id: '5',
    title: 'Heat Pump Installation',
    customer: 'Lars P.',
    address: 'Strandvejen 145, 2900 Hellerup',
    date: '2024-03-20',
    time: '09:00 - 14:00',
    status: 'confirmed',
    payout: 8500,
  },
];

const earnings = [
  {
    id: 'E001',
    date: '2024-03-15',
    service: 'Bathroom Grab Bars',
    amount: 2800,
    commission: 420,
    net: 2380,
    status: 'paid',
  },
  {
    id: 'E002',
    date: '2024-03-10',
    service: 'IKEA Assembly',
    amount: 1600,
    commission: 240,
    net: 1360,
    status: 'paid',
  },
  {
    id: 'E003',
    date: '2024-03-05',
    service: 'Painting Touch-ups',
    amount: 3200,
    commission: 480,
    net: 2720,
    status: 'processing',
  },
];

export default function ProPage() {
  return (
    <SafeClerkProvider>
      <ProContent />
    </SafeClerkProvider>
  );
}

function ProContent() {
  const { isSignedIn, user } = useUser();
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-amber flex items-center justify-center">
                <span className="text-white font-bold">H</span>
              </div>
              <span className="text-lg font-bold text-slate-900">Hilfr Pro</span>
            </Link>
            <div className="flex items-center gap-4">
              {!isSignedIn && (
                <div className="flex items-center gap-2">
                  <SignInButton mode="modal">
                    <Button variant="outline" size="sm">Sign In</Button>
                  </SignInButton>
                  <SignUpButton mode="modal">
                    <Button size="sm" className="gradient-amber text-white border-0">
                      Join as Pro
                    </Button>
                  </SignUpButton>
                </div>
              )}
              {isSignedIn && <UserButton afterSignOutUrl="/" />}
            </div>
          </div>
        </div>
      </header>

      {/* Hero for non-logged in users */}
      {!isSignedIn && (
        <section className="bg-slate-900 text-white py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4 bg-amber-500/20 text-amber-400">For Service Professionals</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Grow Your Business with Hilfr
            </h1>
            <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
              Join Denmark&apos;s premier home services marketplace. Get matched with high-quality leads, enjoy instant payouts, and let us handle the paperwork.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="bg-white/5 border-white/10 backdrop-blur">
                <CardContent className="pt-6 text-center">
                  <Briefcase className="w-10 h-10 mx-auto mb-3 text-amber-400" />
                  <h3 className="font-semibold mb-2">Quality Leads</h3>
                  <p className="text-sm text-slate-400">Ready-to-book customers with verified addresses and clear job descriptions.</p>
                </CardContent>
              </Card>
              <Card className="bg-white/5 border-white/10 backdrop-blur">
                <CardContent className="pt-6 text-center">
                  <CreditCard className="w-10 h-10 mx-auto mb-3 text-amber-400" />
                  <h3 className="font-semibold mb-2">Instant Payouts</h3>
                  <p className="text-sm text-slate-400">Get paid within 24 hours via Stripe Connect. No chasing invoices.</p>
                </CardContent>
              </Card>
              <Card className="bg-white/5 border-white/10 backdrop-blur">
                <CardContent className="pt-6 text-center">
                  <FileCheck className="w-10 h-10 mx-auto mb-3 text-amber-400" />
                  <h3 className="font-semibold mb-2">Zero Admin</h3>
                  <p className="text-sm text-slate-400">We handle invoicing, tax reporting, and VAT automatically.</p>
                </CardContent>
              </Card>
            </div>

            <SignUpButton mode="modal">
              <Button size="lg" className="gradient-amber text-white border-0 hover:opacity-90">
                Apply to Join <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </SignUpButton>
            <p className="text-sm text-slate-400 mt-4">
              Background check and MitID verification required
            </p>
          </div>
        </section>
      )}

      {/* Dashboard for logged-in users */}
      {isSignedIn && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="border-0 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">This Month</p>
                    <p className="text-2xl font-bold text-slate-900">7</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Earnings</p>
                    <p className="text-2xl font-bold text-emerald-600">24,500 kr</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Rating</p>
                    <p className="text-2xl font-bold text-slate-900">4.9</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                    <Star className="w-5 h-5 text-amber-600 fill-amber-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600">Response Rate</p>
                    <p className="text-2xl font-bold text-slate-900">98%</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-slate-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="jobs" className="space-y-6">
            <TabsList className="bg-white border border-slate-200">
              <TabsTrigger value="jobs">Job Market</TabsTrigger>
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="earnings">Earnings</TabsTrigger>
              <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
            </TabsList>

            <TabsContent value="jobs" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-slate-900">Available Jobs Near You</h2>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <MapPin className="w-4 h-4" /> Copenhagen (25 km radius)
                </div>
              </div>

              {availableJobs.map((job) => (
                <Card key={job.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-slate-900">{job.title}</h3>
                          <Badge className={job.urgency === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}>
                            {job.category}
                          </Badge>
                          {job.urgency === 'urgent' && (
                            <Badge className="bg-red-100 text-red-700">Urgent</Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {job.address}
                          </span>
                          <span className="flex items-center gap-1">
                            {job.distance}
                          </span>
                          <span className="text-slate-400">Posted {job.posted}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm text-slate-600">Budget</p>
                          <p className="font-semibold text-slate-900">{job.budget}</p>
                        </div>
                        <Button className="gradient-amber text-white border-0">Apply</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="schedule" className="space-y-4">
              <h2 className="text-lg font-semibold text-slate-900">Upcoming Jobs</h2>

              {upcomingJobs.length === 0 ? (
                <Card className="border-0 shadow-sm">
                  <CardContent className="py-12 text-center">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                    <h3 className="text-lg font-semibold mb-2">No upcoming jobs</h3>
                    <p className="text-slate-600">Check the job market to find new opportunities.</p>
                  </CardContent>
                </Card>
              ) : (
                upcomingJobs.map((job) => (
                  <Card key={job.id} className="border-0 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-slate-900">{job.title}</h3>
                            <Badge className="bg-emerald-100 text-emerald-700">{job.status}</Badge>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                            <span className="flex items-center gap-1">
                              <User className="w-4 h-4" /> {job.customer}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" /> {job.address}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" /> {job.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" /> {job.time}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm text-slate-600">Payout</p>
                            <p className="font-semibold text-emerald-600">{job.payout.toLocaleString()} kr</p>
                          </div>
                          <Button variant="outline">Details</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="earnings" className="space-y-4">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                          <th className="text-left text-sm font-medium text-slate-600 px-6 py-4">Date</th>
                          <th className="text-left text-sm font-medium text-slate-600 px-6 py-4">Service</th>
                          <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Gross</th>
                          <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Commission</th>
                          <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Net</th>
                          <th className="text-center text-sm font-medium text-slate-600 px-6 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {earnings.map((e) => (
                          <tr key={e.id} className="hover:bg-slate-50">
                            <td className="px-6 py-4 text-sm text-slate-700">{e.date}</td>
                            <td className="px-6 py-4 text-sm text-slate-900">{e.service}</td>
                            <td className="px-6 py-4 text-sm text-slate-900 text-right">{e.amount.toLocaleString()} kr</td>
                            <td className="px-6 py-4 text-sm text-red-600 text-right">-{e.commission.toLocaleString()} kr</td>
                            <td className="px-6 py-4 text-sm font-medium text-emerald-600 text-right">{e.net.toLocaleString()} kr</td>
                            <td className="px-6 py-4 text-center">
                              <Badge className={e.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}>
                                {e.status}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="onboarding" className="space-y-4">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Account Verification</CardTitle>
                  <p className="text-slate-600">Complete the steps below to start accepting jobs.</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    {[
                      { step: 'Identity Verification (MitID)', done: true, icon: Shield },
                      { step: 'Background Check', done: true, icon: User },
                      { step: 'Stripe Account Setup', done: false, icon: CreditCard },
                      { step: 'Skills & Certifications', done: false, icon: FileCheck },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-slate-200">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${item.done ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                            <item.icon className={`w-5 h-5 ${item.done ? 'text-emerald-600' : 'text-slate-400'}`} />
                          </div>
                          <div>
                            <p className={`font-medium ${item.done ? 'text-slate-900' : 'text-slate-500'}`}>{item.step}</p>
                            <p className="text-sm text-slate-500">{item.done ? 'Completed' : 'Pending verification'}</p>
                          </div>
                        </div>
                        {!item.done && (
                          <Button variant="outline" size="sm">Complete</Button>
                        )}
                        {item.done && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <p className="text-sm text-slate-600 mb-2">Verification Progress</p>
                    <Progress value={50} className="h-2" />
                    <p className="text-sm text-slate-500 mt-2">2 of 4 steps completed</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      )}
    </div>
  );
}
