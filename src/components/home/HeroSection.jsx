import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../../data/homeData';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeItem = HERO_DATA.showcase[activeIndex];

  const handleScrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      aria-label="Hero Overview"
      className="relative overflow-hidden border-b border-grid-line bg-canvas"
    >
      {/* Asymmetric Split-Tone Architectural Backdrop (Desktop) */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[34%] bg-obsidian lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14 lg:px-8 lg:pb-12 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Story & Interactive Service Selector */}
          <div className="lg:col-span-6 lg:pr-4">
            <p className="font-mono text-[11px] uppercase tracking-telemetry text-accent">
              {HERO_DATA.eyebrow}
            </p>

            <h1 className="mt-4 font-display text-[2.9rem] font-bold leading-[0.95] tracking-architectural text-ink sm:text-6xl lg:text-[4.65rem]">
              <span className="block">{HERO_DATA.headlineLine1}</span>
              <span className="mt-1 block text-accent">{HERO_DATA.headlineLine2}</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-secondary sm:text-lg">
              {HERO_DATA.subheadline}
            </p>

            {/* Clean Interactive Focus Selector */}
            <div className="mt-8">
              <p className="font-mono text-[10px] uppercase tracking-telemetry text-ink-muted">
                Explore What We Do
              </p>
              <div
                role="tablist"
                aria-label="Service focus preview"
                className="mt-3 flex flex-wrap gap-2"
              >
                {HERO_DATA.showcase.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm',
                        isSelected
                          ? 'bg-obsidian text-canvas shadow-sm'
                          : 'border border-ink/15 bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink'
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={HERO_DATA.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(HERO_DATA.primaryCta.href);
                }}
                className="group inline-flex items-center gap-2.5 bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={HERO_DATA.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(HERO_DATA.secondaryCta.href);
                }}
                className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                <span>{HERO_DATA.secondaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>

            {/* Minimal Plain-Text Trust Line */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-grid-line pt-6 font-mono text-xs text-ink-secondary">
              {HERO_DATA.highlights.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-accent" aria-hidden="true">
                      /
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Layered Dual-Photo Architectural Composition */}
          <div className="relative lg:col-span-6">
            <div className="relative pb-10 sm:pb-14 lg:pl-8">
              {/* Primary Tall Architectural Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian-elevated shadow-architectural sm:aspect-[5/6] lg:ml-auto lg:w-[88%]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem.id}
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.45, ease: PRECISION_EASE }}
                    className="h-full w-full"
                  >
                    <Picture
                      srcBase={activeItem.mainImage}
                      alt={activeItem.mainAlt}
                      priority={activeIndex === 0}
                      sizes="(min-width: 1024px) 44vw, 92vw"
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Overlapping Secondary Detail Inset (Craft + Systems Story) */}
              <div className="relative -mt-12 ml-4 w-[68%] border-[6px] border-canvas bg-surface shadow-architectural sm:absolute sm:bottom-0 sm:left-0 sm:mt-0 sm:w-[48%] lg:w-[46%]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={`${activeItem.id}-inset`}
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.35, ease: PRECISION_EASE }}
                      className="h-full w-full"
                    >
                      <Picture
                        srcBase={activeItem.insetImage}
                        alt={activeItem.insetAlt}
                        priority={activeIndex === 0}
                        sizes="(min-width: 1024px) 22vw, 60vw"
                        className="h-full w-full"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between gap-2 bg-surface px-3.5 py-2.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink">
                    {activeItem.insetLabel}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
