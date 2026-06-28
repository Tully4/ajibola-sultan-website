'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/Badge';
import { Search, FileText } from 'lucide-react';
import type { Application } from '@/types';
import { formatDate } from '@/lib/utils';

function TrackForm() {
  const searchParams = useSearchParams();
  const [appId, setAppId] = useState(searchParams.get('id') || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Application | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!appId.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch(`/api/track?id=${encodeURIComponent(appId.trim())}`);
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Application not found');

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Application not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center mb-10">
              <div className="w-12 h-12 bg-[#EFF6FF] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search size={24} className="text-[#2563EB]" />
              </div>
              <h1 className="text-3xl font-bold text-[#0f172a] mb-2">Track Application</h1>
              <p className="text-[#64748b]">Enter your Application ID to check the current status.</p>
            </div>

            <form onSubmit={handleSearch} className="bg-white border border-[#e2e8f0] rounded-2xl p-6 mb-6">
              <div className="flex gap-3">
                <Input
                  placeholder="e.g. VDS-ABC123-XY12"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" loading={loading}>
                  Track
                </Button>
              </div>
            </form>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border border-[#e2e8f0] rounded-2xl p-6"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-xs text-[#64748b] mb-0.5">Application ID</p>
                    <p className="font-mono font-bold text-[#0f172a]">{result.application_id}</p>
                  </div>
                  <StatusBadge status={result.status} />
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-[#64748b] mb-0.5">Service</p>
                      <p className="text-sm font-medium text-[#0f172a]">{result.service_title}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b] mb-0.5">Submitted</p>
                      <p className="text-sm font-medium text-[#0f172a]">{formatDate(result.created_at)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b] mb-0.5">Name</p>
                      <p className="text-sm font-medium text-[#0f172a]">{result.full_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748b] mb-0.5">Last Updated</p>
                      <p className="text-sm font-medium text-[#0f172a]">{formatDate(result.updated_at)}</p>
                    </div>
                  </div>

                  {result.notes && (
                    <div className="bg-[#f8fafc] rounded-xl p-4">
                      <p className="text-xs text-[#64748b] mb-1">Note from team</p>
                      <p className="text-sm text-[#0f172a]">{result.notes}</p>
                    </div>
                  )}

                  {result.documents && result.documents.length > 0 && (
                    <div>
                      <p className="text-xs text-[#64748b] mb-2">Uploaded Documents</p>
                      <div className="flex flex-wrap gap-2">
                        {result.documents.map((url, i) => (
                          <a
                            key={i}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] bg-[#EFF6FF] border border-blue-200 rounded-lg px-3 py-1.5 hover:bg-blue-100 transition-colors"
                            >
                            <FileText size={12} />
                            Document {i + 1}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={null}>
      <TrackForm />
    </Suspense>
  );
}
