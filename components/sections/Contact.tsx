'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ContactSection() {
  const WHATSAPP_NUMBER = '2348073071986'; // Replace with real number
  const PHONE = '+234 807 307 1986';
  const EMAIL = 'ajibolasultandrivingschool@gmail.com';
  const ADDRESS = 'Ajibola Sultan, Lagos, Nigeria';

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl font-bold text-[#0f172a] mb-3">Contact Us</h2>
          <p className="text-[#64748b]">Have questions? We&apos;re here to help.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Phone,
              label: 'Phone',
              value: PHONE,
              href: `tel:${PHONE.replace(/\s/g, '')}`,
              action: 'Call Us',
            },
            {
              icon: Mail,
              label: 'Email',
              value: EMAIL,
              href: `mailto:${EMAIL}`,
              action: 'Send Email',
            },
            {
              icon: MapPin,
              label: 'Address',
              value: ADDRESS,
              href: `https://maps.google.com/?q=${encodeURIComponent(ADDRESS)}`,
              action: 'Get Directions',
            },
            {
              icon: Clock,
              label: 'Business Hours',
              value: 'Mon–Fri: 9am–5pm',
              href: undefined,
              action: undefined,
            },
          ].map(({ icon: Icon, label, value, href, action }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="bg-white border border-[#e2e8f0] rounded-2xl p-6"
            >
              <div className="w-10 h-10 bg-[#EFF6FF] rounded-xl flex items-center justify-center mb-4">
                <Icon size={18} className="text-[#2563EB]" />
              </div>
              <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-1">{label}</p>
              <p className="text-sm text-[#0f172a] font-medium whitespace-pre-line break-words overflow-hidden mb-4">
                {value}
              </p>
              {href && action && (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm" className="px-0">
                    {action} →
                  </Button>
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
              <MessageCircle size={18} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-[#0f172a] text-sm">Chat with us on WhatsApp</p>
              <p className="text-xs text-[#64748b]">Fastest way to get a quick response</p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hello, I have a question about your vehicle documentation services.`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap">
              Open WhatsApp
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
