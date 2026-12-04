import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { PHILOSOPHY_DATA } from '../../data/homeData';
import { ArchitecturalRule, PRECISION_EASE, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function PhilosophySection() {
  const [selectedSpecId, setSelectedSpecId] = useState(PHILOSOPHY_DATA.calibrationSpecs[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative border-b border-grid-line bg-surface py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionReveal>
              <div className="max-w-3xl">
                <div className="mb-4 flex items-center gap-3">
                  <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase tracking-telemetry text-ink-secondary">
                    {PHILOSOPHY_DATA.sectionIndex}
                  </span>
                </div>
                <h2
                  id="philosophy-heading"
                  className="font-display text-3xl font-bold leading-[1.06] tracking-architectural text-ink sm:text-4xl lg:text-[2.65rem]"
                >
                  {PHILOSOPHY_DATA.heading}
                </h2>
              </div>

              <p className="mt-6 text-base font-medium leading-relaxed text-ink sm:text-lg">
                {PHILOSOPHY_DATA.lead}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {PHILOSOPHY_DATA.body}
              </p>

              <div className="mt-8 flex items-center gap-3 border-t border-grid-line pt-6">
                <ShieldCheck className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-wider text-ink-secondary">
                  One Point of Contact · From Design to Handover
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Right Interactive Value Pillars & SEO FAQ */}
          <div className="space-y-10 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {PHILOSOPHY_DATA.calibrationSpecs.map((spec, idx) => {
                const isActive = spec.id === selectedSpecId;
                return (
                  <motion.button
                    key={spec.id}
                    type="button"
                    onClick={() => setSelectedSpecId(spec.id)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: PRECISION_EASE }}
                    className={cn(
                      'group relative flex flex-col justify-between border p-6 text-left transition-all duration-300',
                      isActive
                        ? 'border-obsidian bg-obsidian text-canvas shadow-architectural'
                        : 'border-grid-line bg-canvas text-ink hover:border-ink/40 hover:bg-surface-muted'
                    )}
                    aria-pressed={isActive}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'font-mono text-[11px] uppercase tracking-telemetry',
                          isActive ? 'text-brass' : 'text-ink-muted'
                        )}
                      >
                        {spec.code}
                      </span>
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full transition-colors',
                          isActive ? 'bg-accent' : 'bg-ink/20 group-hover:bg-accent'
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="my-7">
                      <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                        {spec.metric}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold">
                        {spec.label}
                      </h3>
                    </div>

                    <ArchitecturalRule dark={isActive} className="mb-4" />

                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        isActive ? 'text-canvas/80' : 'text-ink-secondary'
                      )}
                    >
                      {spec.detail}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Structured FAQ Block (Matches FAQPage JSON-LD) */}
            <div className="border border-grid-line bg-canvas p-6 sm:p-8">
              <h3 className="font-mono text-xs uppercase tracking-telemetry text-ink-secondary">
                Common Questions
              </h3>
              <div className="mt-4 divide-y divide-grid-line">
                {PHILOSOPHY_DATA.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-sm font-semibold text-ink sm:text-base">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 shrink-0 text-accent transition-transform duration-200',
                            isOpen && 'rotate-180'
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
