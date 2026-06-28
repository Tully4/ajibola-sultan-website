'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SERVICES } from '@/lib/services';
import { Button } from '@/components/ui/Button';
import { CheckCircle, AlertCircle, Clock } from 'lucide-react';

export function ServicesSection() {
  const mainServices = SERVICES.slice(0, 7);
  const otherServices = SERVICES.slice(7);

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0f172a] mb-4">Our Services</h2>
          <p className="text-[#64748b] text-lg max-w-xl mx-auto">
            Everything you need for vehicle documentation and driver services, handled professionally.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {mainServices.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 h-full flex flex-col hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-[#0f172a] text-base mb-2">{service.title}</h3>
                <p className="text-sm text-[#64748b] mb-4 leading-relaxed">{service.description}</p>

                {service.notice && (
                  <div className="flex gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                    <AlertCircle size={14} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">{service.notice}</p>
                  </div>
                )}

                {service.requirements && service.requirements.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-2">Requirements</p>
                    <ul className="space-y-1">
                      {service.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-xs text-[#0f172a]">
                          <span className="w-1 h-1 bg-[#2563EB] rounded-full mt-1.5 flex-shrink-0" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.covers && service.covers.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-2">Payment Covers</p>
                    <ul className="space-y-1">
                      {service.covers.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#0f172a]">
                          <CheckCircle size={12} className="text-green-500 flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {service.optional && service.optional.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-2">Optional</p>
                    {service.optional.map((opt) => (
                      <p key={opt} className="text-xs text-[#64748b]">+ {opt}</p>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-[#e2e8f0] flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#64748b]">Starting from</p>
                    <p className="text-sm font-semibold text-[#2563EB]">{service.priceLabel}</p>
                  </div>
                  <Link href={`/apply?service=${service.id}`}>
                    <Button size="sm">Apply</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other services */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-8"
        >
          <p className="text-sm font-medium text-[#64748b] uppercase tracking-wide mb-4">Other Services</p>
          <div className="flex flex-wrap gap-3">
            {otherServices.map((service) => (
              <Link key={service.id} href={`/apply?service=${service.id}`}>
                <div className="bg-white border border-[#e2e8f0] rounded-xl px-4 py-3 hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer">
                  <p className="text-sm font-medium text-[#0f172a]">{service.title}</p>
                  <p className="text-xs text-[#2563EB] mt-0.5">Apply →</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
