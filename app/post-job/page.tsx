'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useUser, UserButton, SignInButton, SignUpButton } from '@clerk/nextjs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SafeClerkProvider } from '@/components/safe-clerk-provider';
import { cn } from '@/lib/utils';
import { ArrowLeft, ArrowRight, MapPin, Calendar as CalendarIcon, Clock, Upload, X, Camera, Chrome as Home, CircleCheck as CheckCircle2, FileText } from 'lucide-react';
import { format } from 'date-fns';

const serviceCategories = [
  {
    name: 'Aging-in-Place',
    services: ['Bathroom Safety Installation', 'Stair Lift Installation', 'Doorway Widening', 'Grab Bar Installation'],
  },
  {
    name: 'Eco-Handyman',
    services: ['Heat Pump Installation', 'Solar Panel Prep', 'Insulation Upgrade', 'Energy Audit'],
  },
  {
    name: 'Standard Gigs',
    services: ['IKEA Assembly', 'Interior Painting', 'Garden Maintenance', 'Appliance Repair'],
  },
];

const timeSlots = [
  '08:00 - 10:00', '10:00 - 12:00', '12:00 - 14:00', '14:00 - 16:00', '16:00 - 18:00',
];

export default function PostJobPage() {
  return (
    <SafeClerkProvider>
      <PostJobContent />
    </SafeClerkProvider>
  );
}

function PostJobContent() {
  const router = useRouter();
  const { isSignedIn, user } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceCategory: '',
    serviceType: '',
    title: '',
    description: '',
    address: '',
    postalCode: '',
    city: '',
    preferredDate: undefined as Date | undefined,
    preferredTime: '',
    estimatedDuration: '2',
    budget: '',
    urgency: 'normal',
    photos: [] as string[],
  });

  if (!isSignedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="max-w-md w-full mx-4">
          <CardContent className="pt-6 text-center">
            <Home className="w-12 h-12 mx-auto mb-4 text-slate-400" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">Sign in to post a job</h2>
            <p className="text-slate-600 mb-6">Create an account or sign in to get quotes from verified professionals.</p>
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

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    router.push('/dashboard');
  };

  const updateFormData = (field: string, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Back to Dashboard</span>
              </Link>
            </div>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Service' },
              { num: 2, label: 'Details' },
              { num: 3, label: 'Schedule' },
              { num: 4, label: 'Review' },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium',
                    step >= s.num ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-400'
                  )}>
                    {step > s.num ? <CheckCircle2 className="w-5 h-5" /> : s.num}
                  </div>
                  <span className={cn(
                    'text-xs mt-1 hidden sm:block',
                    step >= s.num ? 'text-slate-900 font-medium' : 'text-slate-400'
                  )}>
                    {s.label}
                  </span>
                </div>
                {idx < 3 && (
                  <div className={cn(
                    'flex-1 h-0.5 mx-2',
                    step > s.num ? 'bg-slate-900' : 'bg-slate-200'
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Step 1: Service Selection */}
          {step === 1 && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">What service do you need?</CardTitle>
                <p className="text-slate-600">Select a category and service type.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Service Category</Label>
                  <Select value={formData.serviceCategory} onValueChange={(v) => updateFormData('serviceCategory', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceCategories.map((cat) => (
                        <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {formData.serviceCategory && (
                  <div className="space-y-2">
                    <Label>Service Type</Label>
                    <Select value={formData.serviceType} onValueChange={(v) => updateFormData('serviceType', v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service type" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceCategories
                          .find(c => c.name === formData.serviceCategory)
                          ?.services.map((s) => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {formData.serviceType && (
                  <div className="space-y-2">
                    <Label>Job Title</Label>
                    <Input
                      placeholder="e.g., Bathroom grab bar installation"
                      value={formData.title}
                      onChange={(e) => updateFormData('title', e.target.value)}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Step 2: Description & Location */}
          {step === 2 && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Describe your job</CardTitle>
                <p className="text-slate-600">Provide details to help pros understand what you need.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Describe the work needed, access conditions, any special requirements..."
                    rows={4}
                    value={formData.description}
                    onChange={(e) => updateFormData('description', e.target.value)}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Address</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Street address"
                        value={formData.address}
                        onChange={(e) => updateFormData('address', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Postal Code</Label>
                      <Input
                        placeholder="1000"
                        value={formData.postalCode}
                        onChange={(e) => updateFormData('postalCode', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>City</Label>
                      <Input
                        placeholder="Copenhagen"
                        value={formData.city}
                        onChange={(e) => updateFormData('city', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Photos (optional)</Label>
                  <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center">
                    <Camera className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                    <p className="text-sm text-slate-600 mb-2">Upload photos to help pros assess the job</p>
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" /> Upload Photos
                    </Button>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Estimated Duration</Label>
                    <Select value={formData.estimatedDuration} onValueChange={(v) => updateFormData('estimatedDuration', v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 6, 8].map((h) => (
                          <SelectItem key={h} value={h.toString()}>{h} hour{h > 1 ? 's' : ''}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Urgency</Label>
                    <Select value={formData.urgency} onValueChange={(v) => updateFormData('urgency', v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="normal">Normal (within 2 weeks)</SelectItem>
                        <SelectItem value="urgent">Urgent (within 3 days)</SelectItem>
                        <SelectItem value="emergency">Emergency (within 24h)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Budget (optional)</Label>
                  <Input
                    type="number"
                    placeholder="Your maximum budget in kr"
                    value={formData.budget}
                    onChange={(e) => updateFormData('budget', e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Schedule */}
          {step === 3 && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">When would you like the work done?</CardTitle>
                <p className="text-slate-600">Select your preferred date and time slot.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Preferred Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {formData.preferredDate ? format(formData.preferredDate, 'PPP') : 'Select date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={formData.preferredDate}
                          onSelect={(date) => updateFormData('preferredDate', date)}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>Preferred Time Slot</Label>
                    <Select value={formData.preferredTime} onValueChange={(v) => updateFormData('preferredTime', v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" /> {slot}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Review your job posting</CardTitle>
                <p className="text-slate-600">Make sure everything looks correct before submitting.</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-slate-500">Service</Label>
                    <p className="font-medium">{formData.serviceType || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">Category</Label>
                    <p className="font-medium">{formData.serviceCategory || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">Address</Label>
                    <p className="font-medium">{formData.address || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">Postal Code</Label>
                    <p className="font-medium">{formData.postalCode || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">Date</Label>
                    <p className="font-medium">
                      {formData.preferredDate ? format(formData.preferredDate, 'PPP') : '-'}
                    </p>
                  </div>
                  <div>
                    <Label className="text-slate-500">Time</Label>
                    <p className="font-medium">{formData.preferredTime || '-'}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-slate-500">Description</Label>
                  <p className="font-medium">{formData.description || '-'}</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-amber-900">26% Tax Deduction</p>
                      <p className="text-sm text-amber-700">
                        Labor costs on this job will be automatically reported to Skat.dk for your tax deduction.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
            {step < 4 ? (
              <Button
                className="gradient-amber text-white border-0"
                onClick={handleNext}
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                className="gradient-amber text-white border-0"
                onClick={handleSubmit}
              >
                <FileText className="w-4 h-4 mr-2" /> Post Job
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
