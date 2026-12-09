import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { CONTACT_FAQ_DATA } from '../../data/contactData';
import { PRECISION_EASE, SectionReveal } from '../MotionPrimitives';

export function ContactFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="contact-faq-heading"
      className="border-b border-grid-line bg-white py-16 font-manrope text-contact-charcoal lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionReveal>
              <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
                BEFORE WE BEGIN
              </span>
              <h2
                id="contact-faq-heading"
                className="mt-3 font-editorial text-4xl font-semibold leading-[1.04] tracking-tight text-contact-charcoal sm:text-5xl"
              >
                {CONTACT_FAQ_DATA.heading}
              </h2>
            </SectionReveal>
          </div>

          <div className="divide-y divide-contact-charcoal/15 border-y border-contact-charcoal/15 lg:col-span-8">
            {CONTACT_FAQ_DATA.items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-contact-royal sm:py-6"
                  >
                    <span className="font-editorial text-xl font-semibold sm:text-2xl">
                      {faq.question}
                    </span>
                    <span className="shrink-0 text-contact-royal" aria-hidden="true">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: PRECISION_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm leading-relaxed text-contact-charcoal/75 sm:text-base">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
