import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { cn } from '../../utils/cn';
import { ServiceBreadcrumbs } from './ServiceBreadcrumbs';

export function ServiceDetailHero({ service, variant = 'renovation' }) {
  const isDark = variant === 'technical';
  const isProtection = variant === 'protection';
  const contactHref = `/contact?service=${encodeURIComponent(service.slug)}`;
  const whatsappHref = buildWhatsAppUrl(
    `Hello PS Technical Services, I would like to discuss ${service.name} for a property in the UAE.`
  );

  return (
    <section
      aria-label={`${service.name} Hero`}
      className={cn(
        'relative overflow-hidden border-b pt-6 pb-8 md:pt-8 md:pb-10 lg:pt-10 lg:pb-12',
        isDark && 'border-white/10 bg-contact-charcoal text-white',
        variant === 'renovation' && 'border-grid-line bg-contact-ivory text-contact-charcoal',
        variant === 'finishing' && 'border-grid-line bg-surface text-contact-charcoal',
        isProtection && 'border-white/10 bg-contact-plum text-white'
      )}
    >
      {/* Subtle architectural drafting backdrop grid */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-0 opacity-40',
          isDark || isProtection
            ? 'bg-[radial-gradient(#C4ACCE_1px,transparent_1px)] [background-size:28px_28px] opacity-15'
            : 'bg-architectural-grid [background-size:32px_32px]'
        )}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ServiceBreadcrumbs service={service} dark={isDark || isProtection} />

        <div className="grid grid-cols-1 items-start gap-6 md:gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Editorial Copy & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: PRECISION_EASE }}
            className={cn(
              'lg:col-span-7',
              variant === 'finishing' && 'lg:order-2'
            )}
          >
            <div className="mb-3 flex items-center gap-3">
              <span
                className={cn(
                  'inline-block h-[1px] w-7',
                  isDark || isProtection ? 'bg-contact-lilac' : 'bg-contact-royal'
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  'font-mono text-[11px] font-semibold uppercase tracking-[0.2em]',
                  isDark || isProtection ? 'text-contact-lilac' : 'text-contact-royal'
                )}
              >
                {service.heroEyebrow}
              </span>
            </div>

            <h1
              className={cn(
                'font-editorial text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.5rem]',
                isDark || isProtection ? 'text-white' : 'text-contact-charcoal'
              )}
            >
              {service.h1}
            </h1>

            <p
              className={cn(
                'mt-3.5 max-w-2xl font-manrope text-base leading-relaxed sm:text-lg',
                isDark || isProtection ? 'text-contact-lilac/90' : 'text-ink-secondary'
              )}
            >
              {service.heroSubtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-6 md:gap-4">
              <Link
                to={contactHref}
                className={cn(
                  'group inline-flex items-center gap-2.5 px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                  isDark || isProtection
                    ? 'bg-white text-contact-plum hover:bg-contact-lilac focus-visible:ring-white'
                    : 'bg-contact-royal text-white hover:bg-contact-plum focus-visible:ring-contact-royal'
                )}
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center gap-2 border px-5 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2',
                  isDark || isProtection
                    ? 'border-white/25 text-white hover:border-contact-lilac hover:text-contact-lilac'
                    : 'border-contact-charcoal/25 bg-surface text-contact-charcoal hover:border-contact-royal hover:text-contact-royal'
                )}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Consultation</span>
              </a>
            </div>

            {/* Discipline Meta Spec Strip */}
            <div
              className={cn(
                'mt-6 grid grid-cols-2 gap-4 border-t pt-4 sm:grid-cols-3 md:mt-7 md:pt-5',
                isDark || isProtection ? 'border-white/15' : 'border-grid-line'
              )}
            >
              <div>
                <span
                  className={cn(
                    'block font-mono text-[10px] uppercase tracking-widest',
                    isDark || isProtection ? 'text-contact-lilac/70' : 'text-ink-muted'
                  )}
                >
                  Discipline Code
                </span>
                <span className="mt-1 block font-mono text-sm font-semibold">
                  PS-{service.number}
                </span>
              </div>
              <div>
                <span
                  className={cn(
                    'block font-mono text-[10px] uppercase tracking-widest',
                    isDark || isProtection ? 'text-contact-lilac/70' : 'text-ink-muted'
                  )}
                >
                  Category
                </span>
                <span className="mt-1 block font-manrope text-sm font-medium">
                  {service.categoryLabel}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span
                  className={cn(
                    'block font-mono text-[10px] uppercase tracking-widest',
                    isDark || isProtection ? 'text-contact-lilac/70' : 'text-ink-muted'
                  )}
                >
                  Service Coverage
                </span>
                <span className="mt-1 block font-manrope text-sm font-medium">
                  Dubai &amp; UAE Properties
                </span>
              </div>
            </div>
          </motion.div>

          {/* Architectural Service Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: PRECISION_EASE }}
            className={cn(
              'lg:col-span-5',
              variant === 'finishing' && 'lg:order-1'
            )}
          >
            <div
              className={cn(
                'relative overflow-hidden border p-2',
                isDark || isProtection
                  ? 'border-white/15 bg-white/5'
                  : 'border-grid-line bg-surface shadow-sm'
              )}
            >
              <div
                className={cn(
                  'relative w-full overflow-hidden',
                  (variant === 'renovation' || variant === 'finishing') && 'aspect-[4/3]',
                  (isDark || isProtection) && 'aspect-[16/10]'
                )}
              >
                <Picture
                  srcBase={service.imageBase}
                  alt={service.alt}
                  priority
                  width={1200}
                  height={900}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>

              <div
                className={cn(
                  'mt-2 flex items-center justify-between px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider',
                  isDark || isProtection ? 'text-contact-lilac/80' : 'text-ink-muted'
                )}
              >
                <span>{service.name}</span>
                <span>UAE Technical Standard</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
