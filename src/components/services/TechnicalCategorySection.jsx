import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../../data/services';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';
import { ServiceScopeAccordion } from './ServiceScopeAccordion';
import { cn } from '../../utils/cn';

const CATEGORY_META = SERVICE_CATEGORIES.find((c) => c.id === 'technical-maintenance');
const CATEGORY_SERVICES = SERVICES_LIST.filter((s) => s.category === 'technical-maintenance');

export function TechnicalCategorySection() {
  const [activeServiceId, setActiveServiceId] = useState(CATEGORY_SERVICES[0].id);
  const prefersReduced = useReducedMotion();

  const activeService =
    CATEGORY_SERVICES.find((s) => s.id === activeServiceId) || CATEGORY_SERVICES[0];

  return (
    <section
      id="technical-maintenance"
      aria-labelledby="technical-category-heading"
      className="scroll-mt-32 border-b border-contact-lilac/15 bg-contact-plum py-10 font-manrope text-contact-ivory md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="grid gap-5 border-b border-white/15 pb-6 md:pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-lilac">
              {CATEGORY_META.sectionNumber}
            </span>
            <h2
              id="technical-category-heading"
              className="mt-3 font-editorial text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-5xl"
            >
              {CATEGORY_META.title}
            </h2>
            <p className="mt-2 font-editorial text-2xl italic text-contact-lilac">
              {CATEGORY_META.subtitle}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-contact-ivory/80 sm:text-base lg:col-span-5">
            {CATEGORY_META.description}
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Numbered List of Six Technical Services (Always Visible & Accessible) */}
          <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
            {CATEGORY_SERVICES.map((service) => {
              const isActive = service.id === activeServiceId;
              return (
                <article
                  key={service.id}
                  id={service.anchorId}
                  onMouseEnter={() => setActiveServiceId(service.id)}
                  onFocus={() => setActiveServiceId(service.id)}
                  className={cn(
                    'scroll-mt-36 py-6 transition-colors duration-300',
                    isActive ? 'bg-white/[0.04] px-4 sm:px-6' : 'px-1'
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-telemetry text-contact-lilac">
                        SERVICE {service.number}
                      </span>
                      <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
                        {service.name}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveServiceId(service.id)}
                      className={cn(
                        'shrink-0 border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors',
                        isActive
                          ? 'border-contact-ivory bg-contact-ivory text-contact-plum'
                          : 'border-white/25 text-contact-lilac hover:border-white'
                      )}
                    >
                      {isActive ? 'Previewing' : 'Preview'}
                    </button>
                  </div>

                  {/* Mobile Inline Photo */}
                  <div className="mt-4 aspect-[16/10] w-full overflow-hidden bg-contact-charcoal lg:hidden">
                    <Picture
                      srcBase={service.imageBase}
                      alt={service.alt}
                      sizes="95vw"
                      className="h-full w-full"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-contact-ivory/85 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-5">
                    <ServiceScopeAccordion scope={service.scope} dark />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 bg-contact-ivory px-5 py-3 text-xs font-semibold uppercase tracking-wider text-contact-plum transition-colors hover:bg-white"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      to={`/contact?service=${service.id}`}
                      className="inline-flex items-center border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-contact-lilac hover:text-contact-lilac"
                    >
                      <span>Request a Quotation</span>
                    </Link>

                    <a
                      href={buildWhatsAppUrl(
                        `Hello PS Technical Services, I would like to enquire about your ${service.name} services. Please provide further information.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-wider text-contact-lilac hover:text-white"
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Technical Photography Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-36 lg:col-span-5 lg:block">
            <div className="relative overflow-hidden border border-white/15 bg-contact-charcoal shadow-architectural">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeService.id}
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.4, ease: PRECISION_EASE }}
                    className="h-full w-full"
                  >
                    <Picture
                      srcBase={activeService.imageBase}
                      alt={activeService.alt}
                      sizes="40vw"
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-contact-plum/90 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-6 bottom-6 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-telemetry text-contact-lilac">
                    TECHNICAL SERVICE {activeService.number}
                  </span>
                  <p className="mt-1 font-editorial text-2xl font-semibold">
                    {activeService.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
