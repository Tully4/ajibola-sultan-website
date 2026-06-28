'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, Clock, CheckCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Subtle background circle */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EFF6FF] rounded-full -translate-y-1/3 translate-x-1/3 blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 bg-[#EFF6FF] text-[#2563EB] px-3 py-1.5 rounded-full text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 bg-[#2563EB] rounded-full" />
              Nigeria's Trusted Vehicle Documentation Service
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0f172a] leading-[1.1]  tracking-tight mb-6">
               Welcome to{' '} {' '}
               <span className="text-[#2563EB]">Ajibola Sultan </span>
               <span className="text-[#0f172a]">Driving School</span>
               </h1>

            <p className="text-lg text-[#64748b] leading-relaxed mb-8 max-w-md">
              Fast and reliable vehicle documentation and driver services. From registration to
              driver&apos;s license — we handle the paperwork so you don&apos;t have to.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <Link href="/apply">
                <Button size="lg" className="gap-2">
                  Apply Now <ArrowRight size={16} />
                </Button>
              </Link>
              <Link href="/#services">
                <Button size="lg" variant="secondary">
                  View Services
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                { icon: Shield, label: 'Licensed & Trusted' },
                { icon: Clock, label: 'Fast Processing' },
                { icon: CheckCircle, label: 'All Documentation' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-[#64748b]">
                  <Icon size={16} className="text-[#2563EB]" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — abstract vehicle illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main card */}
              <div className="bg-white border border-[#e2e8f0] rounded-2xl p-8 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#EFF6FF] rounded-xl flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <rect x="1" y="11" width="18" height="7" rx="2" fill="#2563EB" />
                      <rect x="3.5" y="7" width="13" height="5" rx="1.5" fill="#93c5fd" />
                      <rect x="5" y="8" width="4" height="3" rx="0.5" fill="#dbeafe" />
                      <rect x="11" y="8" width="4" height="3" rx="0.5" fill="#dbeafe" />
                      <circle cx="5" cy="17" r="2" fill="#1e3a8a" />
                      <circle cx="15" cy="17" r="2" fill="#1e3a8a" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-[#64748b]">Application Status</p>
                    <p className="text-sm font-semibold text-[#0f172a]">VDS-ABC123</p>
                  </div>
                  <span className="ml-auto bg-green-50 text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full text-xs font-medium">
                    Ready for Collection
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { step: 'Application Submitted', done: true },
                    { step: 'Documents Verified', done: true },
                    { step: 'Processing Complete', done: true },
                    { step: 'Ready for Collection', done: true },
                  ].map(({ step, done }) => (
                    <div key={step} className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          done ? 'bg-[#2563EB]' : 'bg-[#e2e8f0]'
                        }`}
                      >
                        {done && (
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm ${done ? 'text-[#0f172a]' : 'text-[#64748b]'}`}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Float card 1 */}
              <div className="absolute -top-4 -right-4 bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-md">
                <p className="text-xs text-[#64748b] mb-0.5">Services Available</p>
                <p className="text-2xl font-bold text-[#2563EB]">9+</p>
              </div>

              {/* Float card 2 */}
              <div className="absolute -bottom-4 -left-4 bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-md">
                <p className="text-xs text-[#64748b] mb-0.5">Applications Processed</p>
                <p className="text-2xl font-bold text-[#0f172a]">500+</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
