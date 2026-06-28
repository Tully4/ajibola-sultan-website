'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What documents are required for vehicle registration?',
    answer:
      'For Tokunbo (imported) vehicles: custom duty paper and receipt of purchase. For change of ownership: previous owner\'s document, receipt of purchase, and an affidavit for the sales transaction. Specific requirements vary by service — check the service card for details.',
  },
  {
    question: 'How long does processing take?',
    answer:
      "Processing times vary by service. Vehicle registration and change of ownership typically take 5–10 working days. Driver's license (fresh application) takes 26 days as it requires biometrics capture and national processing. Renewals are generally faster — contact us for current estimates.",
  },
  {
    question: 'How do I submit my documents?',
    answer:
      'You can submit documents online through our application form — simply upload scanned copies or clear photos of your documents directly on the form. For physical originals that may be required, our team will contact you after your online submission.',
  },
  {
    question: "Where do I go for biometrics?",
    answer:
      'Biometrics for fresh driver\'s license applications must be done in person at our office. After you submit your application online, we\'ll contact you to schedule your biometrics appointment. Our office address and contact details are in the Contact section below.',
  },
  {
    question: 'How do I track my application?',
    answer:
      'After submitting your application, you\'ll receive a unique Application ID. You can use this ID on our Track Application page (linked in the navigation) to check the current status of your application at any time.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'Contact us for current payment options. We\'ll discuss payment details once your application has been reviewed and a quote provided. We\'ll send instructions via phone or email.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-[#e2e8f0] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-[#0f172a] pr-4">{question}</span>
        <ChevronDown
          size={16}
          className={`text-[#64748b] flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-sm text-[#64748b] leading-relaxed pb-5">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-[#0f172a] mb-3">Frequently Asked Questions</h2>
          <p className="text-[#64748b]">Everything you need to know about our services.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white border border-[#e2e8f0] rounded-2xl px-6"
        >
          {faqs.map((faq) => (
            <FAQItem key={faq.question} {...faq} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
