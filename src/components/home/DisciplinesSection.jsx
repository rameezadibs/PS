import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const DISCIPLINE_SERVICE_ROUTE = {
  hvac: '/services/ac-installation-maintenance',
  electrical: '/services/electrical-services',
  fitout: '/services/full-home-renovation',
  plumbing: '/services/plumbing-services',
  bms: '/services/villa-renovation',
};
import { ArrowUpRight, Check } from 'lucide-react';
import { DISCIPLINES_DATA } from '../../data/homeData';
import { Picture } from '../Picture';
import { PRECISION_EASE, SectionHeader, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function DisciplinesSection() {
  const [activeId, setActiveId] = useState(DISCIPLINES_DATA.items[0].id);
  const prefersReduced = useReducedMotion();
  const navigate = useNavigate();

  const activeService =
    DISCIPLINES_DATA.items.find((d) => d.id === activeId) || DISCIPLINES_DATA.items[0];

  const handleRequestQuote = () => {
    navigate('/contact');
  };

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="border-b border-grid-line bg-canvas pb-8 pt-12 lg:pb-10 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionReveal>
            <SectionHeader
              indexLabel={DISCIPLINES_DATA.sectionIndex}
              heading={DISCIPLINES_DATA.heading}
              subtitle={DISCIPLINES_DATA.subtitle}
            />
          </SectionReveal>

          <Link
            to="/services"
            className="inline-flex w-fit items-center gap-2 border border-ink/20 bg-surface px-5 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:border-obsidian hover:bg-obsidian hover:text-canvas"
          >
            <span>Explore All 18 Services</span>
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </Link>
        </div>

        {/* Expanding 5-Pillar Architectural Showcase (Desktop) & Stacked Cards (Mobile) */}
        <div
          role="tablist"
          aria-label="Core Services"
          className="mt-12 flex flex-col gap-3 lg:h-[470px] lg:flex-row"
        >
          {DISCIPLINES_DATA.items.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'group relative overflow-hidden bg-obsidian text-left transition-all duration-500 ease-precision focus-visible:outline-none',
                  isSelected
                    ? 'min-h-[300px] lg:flex-[2.8]'
                    : 'min-h-[84px] lg:flex-1 lg:hover:flex-[1.2]'
                )}
              >
                {/* Background Architectural Photography */}
                <Picture
                  srcBase={item.imageBase}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 45vw, 95vw"
                  className="absolute inset-0 h-full w-full"
                  imgClassName={cn(
                    'transition-all duration-700 ease-precision',
                    isSelected
                      ? 'scale-100 opacity-75'
                      : 'scale-105 opacity-35 grayscale group-hover:opacity-55 group-hover:grayscale-0'
                  )}
                />

                {/* Gradient Scrim */}
                <div
                  className={cn(
                    'pointer-events-none absolute inset-0 transition-opacity duration-500',
                    isSelected
                      ? 'bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/15'
                      : 'bg-obsidian/65 group-hover:bg-obsidian/50'
                  )}
                  aria-hidden="true"
                />

                {/* Active Accent Top Bar */}
                {isSelected && (
                  <span
                    className="absolute inset-x-0 top-0 h-1 bg-accent"
                    aria-hidden="true"
                  />
                )}

                {/* Card Content */}
                <div className="relative flex h-full flex-col justify-between p-5 text-canvas sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        'font-mono text-xs uppercase tracking-telemetry',
                        isSelected ? 'text-accent' : 'text-brass'
                      )}
                    >
                      {item.index}
                    </span>

                    {isSelected && (
                      <span className="border border-canvas/20 bg-obsidian/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-canvas backdrop-blur-sm">
                        {item.shortTag}
                      </span>
                    )}
                  </div>

                  <div className="mt-auto">
                    {isSelected && (
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-telemetry text-brass">
                        {item.metricLabel}: {item.metricValue}
                      </p>
                    )}

                    <h3
                      id={isSelected ? 'disciplines-heading' : undefined}
                      className={cn(
                        'font-display font-bold leading-snug transition-all',
                        isSelected ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'
                      )}
                    >
                      {item.name}
                    </h3>

                    {isSelected && (
                      <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-canvas/85">
                        {item.summary}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Deliverables & Standards Bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            role="tabpanel"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: PRECISION_EASE }}
            className="mt-4 grid gap-6 border border-grid-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-telemetry text-ink-muted">
                What’s Included in {activeService.name}
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {activeService.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2.5 text-sm text-ink">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-grid-line pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-telemetry text-ink-muted">
                  Key Standards
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeService.standards.map((std) => (
                    <span
                      key={std}
                      className="border border-grid-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="inline-flex w-fit items-center gap-2 bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
                >
                  <span>Get a Quote for {activeService.name.split('(')[0].trim()}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <Link
                  to={DISCIPLINE_SERVICE_ROUTE[activeService.id] || '/services'}
                  className="font-mono text-xs uppercase tracking-wider text-ink-secondary hover:text-accent"
                >
                  View Details →
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
