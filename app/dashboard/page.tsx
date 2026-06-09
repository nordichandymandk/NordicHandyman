'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useUser, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';
import { Calendar, Chrome as Home, MessageSquare, CreditCard, FileText, Plus, MapPin, Clock, User, Star, TrendingUp, ArrowRight } from 'lucide-react';

const activeJobs = [
  {
    id: '1',
    title: 'Bathroom Safety Installation',
    status: 'in_progress',
    professional: 'Anders M.',
    address: 'Sortedam Dossering 55, 2100',
    scheduledDate: '2024-03-15',
    estimatedCost: 8500,
  },
  {
    id: '2',
    title: 'Heat Pump Consultation',
    status: 'scheduled',
    professional: 'Sofie L.',
    address: 'Nybrogade 12, 1200',
    scheduledDate: '2024-03-20',
    estimatedCost: 1200,
  },
];

const pastJobs = [
  {
    id: '3',
    title: 'IKEA Wardrobe Assembly',
    professional: 'Lars P.',
    completedDate: '2024-03-01',
    cost: 2400,
    rating: 5,
    taxSaved: 624,
  },
  {
    id: '4',
    title: 'Interior Painting - Living Room',
    professional: 'Mette A.',
    completedDate: '2024-02-15',
    cost: 12000,
    rating: 5,
    taxSaved: 3120,
  },
];

const invoices = [
  {
    id: 'INV-2024-001',
    date: '2024-03-01',
    service: 'IKEA Wardrobe Assembly',
    laborCost: 2400,
    materialsCost: 0,
    total: 2400,
    taxDeductible: 624,
    status: 'paid',
  },
  {
    id: 'INV-2024-002',
    date: '2024-02-15',
    service: 'Interior Painting',
    laborCost: 12000,
    materialsCost: 3000,
    total: 15000,
    taxDeductible: 3120,
    status: 'paid',
  },
];

export default function DashboardPage() {
  return (
    <SafeClerkProvider>
      <DashboardContent />
    </SafeClerkProvider>
  );
}

function DashboardContent() {
  const { isSignedIn, user } = useUser();

  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <Home className="w-12 h-12 mx-auto mb-4 text-slate-400" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">Sign in to your dashboard</h2>
            <p className="text-slate-600 mb-6">Access your jobs, invoices, and tax deductions.</p>
            <div className="flex flex-col gap-3">
              <SignInButton mode="modal">
                <Button className="w-full gradient-amber text-white border-0">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button variant="outline" className="w-full">Create Account</Button>
              </SignUpButton>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg gradient-amber flex items-center justify-center">
                  <span className="text-white font-bold">H</span>
                </div>
                <span className="text-lg font-bold text-slate-900">Hilfr</span>
              </Link>
              <nav className="hidden md:flex items-center gap-4">
                <Link href="/dashboard" className="text-sm font-medium text-slate-900">Dashboard</Link>
                <Link href="/post-job" className="text-sm font-medium text-slate-600 hover:text-slate-900">Post Job</Link>
                <Link href="/tax-savings" className="text-sm font-medium text-slate-600 hover:text-slate-900">Tax Savings</Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/post-job">
                <Button size="sm" className="gradient-amber text-white border-0">
                  <Plus className="w-4 h-4 mr-2" /> New Job
                </Button>
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.firstName || 'Homeowner'}
          </h1>
          <p className="text-slate-600 mt-1">Manage your home services and track your tax savings.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Active Jobs</p>
                  <p className="text-2xl font-bold text-slate-900">2</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">12</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Star className="w-5 h-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Tax Saved</p>
                  <p className="text-2xl font-bold text-emerald-600">3,744 kr</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Spent</p>
                  <p className="text-2xl font-bold text-slate-900">45,200 kr</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="bg-white border border-slate-200">
            <TabsTrigger value="active">Active Jobs</TabsTrigger>
            <TabsTrigger value="past">Past Jobs</TabsTrigger>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeJobs.length === 0 ? (
              <Card className="border-0 shadow-sm">
                <CardContent className="py-12 text-center">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No active jobs</h3>
                  <p className="text-slate-600 mb-4">Post a new job to get started.</p>
                  <Link href="/post-job">
                    <Button className="gradient-amber text-white border-0">Post a Job</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              activeJobs.map((job) => (
                <Card key={job.id} className="border-0 shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-slate-900">{job.title}</h3>
                          <Badge className={job.status === 'in_progress' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}>
                            {job.status === 'in_progress' ? 'In Progress' : 'Scheduled'}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" /> {job.professional}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {job.address}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" /> {job.scheduledDate}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-sm text-slate-600">Estimated</p>
                          <p className="font-semibold text-slate-900">{job.estimatedCost.toLocaleString()} kr</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="w-4 h-4 mr-2" /> Chat
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastJobs.map((job) => (
              <Card key={job.id} className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-slate-900">{job.title}</h3>
                        <Badge className="bg-emerald-100 text-emerald-700">Completed</Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" /> {job.professional}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> {job.completedDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-amber-500 text-amber-500" /> {job.rating}/5
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-slate-600">Cost: {job.cost.toLocaleString()} kr</p>
                        <p className="text-sm font-medium text-emerald-600">Tax saved: {job.taxSaved} kr</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <FileText className="w-4 h-4 mr-2" /> Invoice
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="invoices" className="space-y-4">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr>
                        <th className="text-left text-sm font-medium text-slate-600 px-6 py-4">Invoice</th>
                        <th className="text-left text-sm font-medium text-slate-600 px-6 py-4">Service</th>
                        <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Labor</th>
                        <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Materials</th>
                        <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Total</th>
                        <th className="text-right text-sm font-medium text-slate-600 px-6 py-4">Tax Deductible</th>
                        <th className="text-center text-sm font-medium text-slate-600 px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {invoices.map((invoice) => (
                        <tr key={invoice.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                            <p className="font-medium text-slate-900 text-sm">{invoice.id}</p>
                            <p className="text-xs text-slate-500">{invoice.date}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-700">{invoice.service}</td>
                          <td className="px-6 py-4 text-sm text-slate-900 text-right">{invoice.laborCost.toLocaleString()} kr</td>
                          <td className="px-6 py-4 text-sm text-slate-900 text-right">{invoice.materialsCost.toLocaleString()} kr</td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">{invoice.total.toLocaleString()} kr</td>
                          <td className="px-6 py-4 text-sm font-medium text-emerald-600 text-right">
                            {invoice.taxDeductible.toLocaleString()} kr
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Badge className="bg-emerald-100 text-emerald-700">{invoice.status}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Tax Savings Summary */}
        <Card className="mt-8 border-0 shadow-sm bg-gradient-to-r from-amber-50 to-orange-50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Your Tax Savings Summary</h3>
                <p className="text-sm text-slate-600">
                  Total labor costs this year: 14,400 kr | Tax deduction (26%): 3,744 kr
                </p>
                <p className="text-xs text-slate-500 mt-1">Automatically reported to Skat.dk</p>
              </div>
              <Link href="/tax-savings">
                <Button variant="outline" className="border-amber-600 text-amber-700 hover:bg-amber-100">
                  View Details <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
