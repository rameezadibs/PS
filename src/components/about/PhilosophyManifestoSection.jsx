import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MANIFESTO_DATA } from '../../data/aboutData';
import { Picture } from '../Picture';
import { PRECISION_EASE, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function PhilosophyManifestoSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStatement = MANIFESTO_DATA.statements[activeIndex];

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="border-b border-white/15 bg-[#652879] pb-8 pt-6 text-canvas lg:pb-10 lg:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="font-mono text-xs uppercase tracking-telemetry text-contact-lilac">
            {MANIFESTO_DATA.label}
          </span>
          <h2
            id="manifesto-heading"
            className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-architectural text-white sm:text-5xl lg:text-6xl"
          >
            {MANIFESTO_DATA.heading}
          </h2>
        </SectionReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Four Interactive Horizontal Typography Rows */}
          <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {MANIFESTO_DATA.statements.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={item.number} className="relative">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="group w-full py-6 text-left focus-visible:outline-none sm:py-7"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={cn(
                          'font-mono text-xs transition-colors',
                          isActive ? 'text-contact-lilac' : 'text-white/60'
                        )}
                      >
                        {item.number}
                      </span>

                      <div className="flex-1">
                        <span
                          className={cn(
                            'block font-display text-2xl font-bold tracking-tight transition-colors duration-300 sm:text-3xl',
                            isActive
                              ? 'text-white'
                              : 'text-white/75 group-hover:text-white'
                          )}
                        >
                          {item.title}
                        </span>

                        {isActive && (
                          <motion.p
                            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, ease: PRECISION_EASE }}
                            className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base"
                          >
                            {item.description}
                          </motion.p>
                        )}
                      </div>
                    </div>

                    {/* Animated Fine Underline Across Selected Statement */}
                    {isActive && (
                      <motion.span
                        layoutId="manifesto-underline"
                        transition={{ duration: 0.35, ease: PRECISION_EASE }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-contact-lilac"
                      />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Fixed Exhibition Image Frame */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian shadow-architectural">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStatement.number}
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.4, ease: PRECISION_EASE }}
                  className="h-full w-full"
                >
                  <img
                    src={activeStatement.src}
                    alt={activeStatement.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-xs text-canvas">
                <span>
                  {activeStatement.number} — {activeStatement.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
