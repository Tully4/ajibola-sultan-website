'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { SERVICES } from '@/lib/services';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { FileUpload } from '@/components/ui/FileUpload';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { CheckCircle, ChevronLeft, AlertCircle } from 'lucide-react';
import type { Service } from '@/types';

const baseSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().min(10, 'Phone number is required'),
  serviceId: z.string().min(1, 'Please select a service'),
});

type BaseForm = z.infer<typeof baseSchema>;

function SuccessScreen({ applicationId }: { applicationId: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center"
      >
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-[#0f172a] mb-3">Application Submitted!</h1>
        <p className="text-[#64748b] mb-6">
          Your application has been received. We&apos;ll review it and contact you shortly.
        </p>
        <div className="bg-[#EFF6FF] border border-blue-200 rounded-2xl p-5 mb-8">
          <p className="text-sm text-[#64748b] mb-1">Your Application ID</p>
          <p className="text-xl font-bold text-[#2563EB] font-mono tracking-wide">{applicationId}</p>
          <p className="text-xs text-[#64748b] mt-2">Save this ID to track your application status</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={`/track?id=${applicationId}`}>
            <Button variant="primary">Track Application</Button>
          </Link>
          <Link href="/">
            <Button variant="secondary">Back to Home</Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function ApplyForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preSelectedService = searchParams.get('service') || '';

  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [dynamicFields, setDynamicFields] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successId, setSuccessId] = useState('');

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<BaseForm>({
    resolver: zodResolver(baseSchema),
    defaultValues: { serviceId: preSelectedService },
  });

  useEffect(() => {
    if (preSelectedService) {
      const svc = SERVICES.find((s) => s.id === preSelectedService);
      setSelectedService(svc || null);
      setValue('serviceId', preSelectedService);
    }
  }, [preSelectedService, setValue]);

  const handleServiceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    const svc = SERVICES.find((s) => s.id === id);
    setSelectedService(svc || null);
    setValue('serviceId', id);
    setDynamicFields({});
    setUploadedFiles([]);
  };

  const onSubmit = async (data: BaseForm) => {
    setSubmitting(true);
    setError('');

    try {
      // Upload files first
      const uploadedUrls: string[] = [];

      for (const file of uploadedFiles) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('applicationId', 'temp');

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (res.ok) {
          const { url } = await res.json();
          uploadedUrls.push(url);
        }
      }

      // Submit application
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          formData: dynamicFields,
          documents: uploadedUrls,
          serviceTitle: selectedService?.title || data.serviceId,
        }),
      });

      const result = await res.json();

      if (!res.ok) throw new Error(result.error || 'Submission failed');

      setSuccessId(result.applicationId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successId) return <SuccessScreen applicationId={successId} />;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#0f172a] transition-colors mb-6">
              <ChevronLeft size={16} />
              Back to home
            </Link>
            <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Apply Online</h1>
            <p className="text-[#64748b]">Fill in your details and upload the required documents.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Service selection */}
            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-[#0f172a]">Select Service</h2>
              <Select
                label="Service"
                required
                options={SERVICES.map((s) => ({ value: s.id, label: s.title }))}
                value={selectedService?.id || preSelectedService}
                onChange={handleServiceChange}
                error={errors.serviceId?.message}
              />

              {selectedService?.notice && (
                <div className="flex gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <AlertCircle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700">{selectedService.notice}</p>
                </div>
              )}

              {selectedService?.requirements && (
                <div className="bg-[#f8fafc] rounded-xl p-4">
                  <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-2">Documents Required</p>
                  <ul className="space-y-1">
                    {selectedService.requirements.map((req) => (
                      <li key={req} className="text-sm text-[#0f172a] flex items-start gap-2">
                        <span className="w-1 h-1 bg-[#2563EB] rounded-full mt-2 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Contact details */}
            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-[#0f172a]">Your Details</h2>
              <Input
                label="Full Name"
                required
                placeholder="First and last name"
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="Email Address"
                  type="email"
                  required
                  placeholder="you@example.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  required
                  placeholder="+234 800 000 0000"
                  error={errors.phone?.message}
                  {...register('phone')}
                />
              </div>
            </div>

            {/* Dynamic service fields */}
            {selectedService?.formFields && selectedService.formFields.filter(f => f.type !== 'file').length > 0 && (
              <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 space-y-4">
                <h2 className="font-semibold text-[#0f172a]">Service Information</h2>
                {selectedService.formFields.filter(f => f.type !== 'file').map((field) => {
                  if (field.type === 'select') {
                    return (
                      <Select
                        key={field.name}
                        label={field.label}
                        required={field.required}
                        options={field.options || []}
                        value={dynamicFields[field.name] || ''}
                        onChange={(e) => setDynamicFields(p => ({ ...p, [field.name]: e.target.value }))}
                      />
                    );
                  }
                  return (
                    <Input
                      key={field.name}
                      label={field.label}
                      type={field.type}
                      required={field.required}
                      value={dynamicFields[field.name] || ''}
                      onChange={(e) => setDynamicFields(p => ({ ...p, [field.name]: e.target.value }))}
                    />
                  );
                })}
              </div>
            )}

            {/* File upload */}
            <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 space-y-4">
              <div>
                <h2 className="font-semibold text-[#0f172a] mb-1">Upload Documents</h2>
                <p className="text-sm text-[#64748b]">Upload clear photos or scans of your required documents.</p>
              </div>
              <FileUpload
                label="Documents"
                accept="image/*,.pdf"
                multiple
                onChange={setUploadedFiles}
              />
            </div>

            {error && (
              <div className="flex gap-2 bg-red-50 border border-red-200 rounded-xl p-4">
                <AlertCircle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              loading={submitting}
              className="w-full"
            >
              Submit Application
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-[#2563EB] border-t-transparent rounded-full" /></div>}>
      <ApplyForm />
    </Suspense>
  );
}
