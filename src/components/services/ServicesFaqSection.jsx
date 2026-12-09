import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { SERVICES_FAQ_DATA } from '../../data/services';
import { cn } from '../../utils/cn';

export function ServicesFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      aria-labelledby="services-faq-heading"
      className="border-b border-grid-line bg-white py-8 font-manrope text-contact-charcoal md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
              QUESTIONS &amp; ANSWERS
            </span>
            <h2
              id="services-faq-heading"
              className="mt-3 font-editorial text-4xl font-semibold leading-[1.04] tracking-tight text-contact-charcoal sm:text-5xl"
            >
              {SERVICES_FAQ_DATA.heading}
            </h2>
          </div>

          {/* All FAQ answers stay rendered in DOM for full search-engine crawlability */}
          <div className="divide-y divide-contact-charcoal/15 border-y border-contact-charcoal/15 lg:col-span-8">
            {SERVICES_FAQ_DATA.items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-6 py-4 text-left transition-colors hover:text-contact-royal sm:py-5"
                  >
                    <h3 className="font-editorial text-xl font-semibold sm:text-2xl">
                      {faq.question}
                    </h3>
                    <span className="shrink-0 text-contact-royal" aria-hidden="true">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <div
                    className={cn(
                      'grid transition-[grid-template-rows,opacity] duration-300',
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    )}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-8 text-sm leading-relaxed text-contact-charcoal/75 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
