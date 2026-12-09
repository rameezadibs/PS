import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST, SOLUTION_FINDER_GOALS } from '../../data/services';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function SolutionFinderSection() {
  const [selectedGoalId, setSelectedGoalId] = useState(SOLUTION_FINDER_GOALS[0].id);
  const prefersReduced = useReducedMotion();

  const activeGoal =
    SOLUTION_FINDER_GOALS.find((g) => g.id === selectedGoalId) || SOLUTION_FINDER_GOALS[0];

  const recommendedServices = activeGoal.serviceIds
    .map((id) => SERVICES_LIST.find((s) => s.id === id))
    .filter(Boolean);

  return (
    <section
      aria-labelledby="solution-finder-heading"
      className="border-b border-grid-line bg-white py-8 font-manrope text-contact-charcoal md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
            FIND YOUR SOLUTION
          </span>
          <h2
            id="solution-finder-heading"
            className="mt-3 font-editorial text-4xl font-semibold leading-[1.02] tracking-tight text-contact-charcoal sm:text-5xl"
          >
            Not sure where to begin?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-contact-charcoal/80 sm:text-base">
            Tell us what you would like to improve, and discover the services that may be relevant to your requirements.
          </p>
        </div>

        <div className="mt-6 grid gap-6 md:mt-8 lg:grid-cols-12 lg:gap-8">
          {/* Five Selectable Requirements */}
          <div
            role="tablist"
            aria-label="Property improvement goal"
            className="flex flex-col divide-y divide-contact-charcoal/15 border-y border-contact-charcoal/15 lg:col-span-5"
          >
            {SOLUTION_FINDER_GOALS.map((goal) => {
              const isSelected = goal.id === selectedGoalId;
              return (
                <button
                  key={goal.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGoalId(goal.id)}
                  className={cn(
                    'group flex items-center justify-between gap-4 py-5 text-left transition-colors duration-200',
                    isSelected
                      ? 'bg-contact-ivory px-4 text-contact-royal'
                      : 'px-2 text-contact-charcoal hover:text-contact-royal'
                  )}
                >
                  <span className="font-editorial text-xl font-semibold sm:text-2xl">
                    {goal.label}
                  </span>
                  <ArrowRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-200',
                      isSelected ? 'translate-x-0.5 text-contact-royal' : 'opacity-40 group-hover:opacity-100'
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Recommended Services Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeGoal.id}
                role="tabpanel"
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: PRECISION_EASE }}
                className="border border-contact-charcoal/15 bg-contact-ivory p-6 sm:p-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
                  RECOMMENDED SERVICES
                </p>
                <p className="mt-2 text-sm text-contact-charcoal/80 sm:text-base">
                  {activeGoal.summary}
                </p>

                <ul className="mt-6 divide-y divide-contact-charcoal/15 border-t border-contact-charcoal/15">
                  {recommendedServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-contact-royal">
                          {service.number} · {service.categoryLabel}
                        </span>
                        <p className="font-editorial text-xl font-semibold text-contact-charcoal">
                          {service.name}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          to={`/services/${service.id}`}
                          className="inline-flex items-center gap-1.5 bg-contact-royal px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-contact-plum"
                        >
                          <span>Explore Service</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/contact?service=${service.id}`}
                          className="inline-flex items-center border border-grid-line px-3.5 py-2 text-xs font-semibold text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
                        >
                          <span>Request a Quotation</span>
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
