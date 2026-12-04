import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../data/homeData';
import { PRECISION_EASE, SectionHeader, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const items = TESTIMONIALS_DATA.items;
  const active = items[index];

  const handlePrev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () => setIndex((prev) => (prev + 1) % items.length);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-b border-grid-line bg-canvas py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <SectionReveal>
              <SectionHeader
                indexLabel={TESTIMONIALS_DATA.sectionIndex}
                heading={TESTIMONIALS_DATA.heading}
              />

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous client verification"
                  className="flex h-11 w-11 items-center justify-center border border-ink/20 bg-surface text-ink transition-colors hover:border-obsidian hover:bg-obsidian hover:text-canvas"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next client verification"
                  className="flex h-11 w-11 items-center justify-center border border-ink/20 bg-surface text-ink transition-colors hover:border-obsidian hover:bg-obsidian hover:text-canvas"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="ml-3 flex items-center gap-2">
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      aria-label={`View quote ${idx + 1}`}
                      className={cn(
                        'h-2 transition-all',
                        idx === index ? 'w-7 bg-accent' : 'w-2 bg-ink/20 hover:bg-ink/40'
                      )}
                    />
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: PRECISION_EASE }}
                className="relative border border-grid-line bg-surface p-8 shadow-architectural sm:p-10"
              >
                <Quote className="h-8 w-8 text-accent/35" aria-hidden="true" />
                <p
                  id="testimonials-heading"
                  className="mt-5 font-display text-xl font-medium leading-snug text-ink sm:text-2xl"
                >
                  “{active.quote}”
                </p>

                <footer className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-grid-line pt-6">
                  <div>
                    <cite className="block font-display text-base font-bold not-italic text-ink">
                      {active.author}
                    </cite>
                    <p className="text-sm text-ink-secondary">
                      {active.role} · {active.company}
                    </p>
                  </div>
                  <span className="border border-grid-line bg-canvas px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-secondary">
                    {active.projectRef}
                  </span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
