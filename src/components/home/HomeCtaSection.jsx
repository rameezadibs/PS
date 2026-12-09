import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { PRECISION_EASE } from '../MotionPrimitives';

export function HomeCtaSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-b border-grid-line-dark bg-obsidian py-16 text-canvas lg:py-24"
    >
      {/* Subtle Copper Architectural Glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-contact-royal/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: PRECISION_EASE }}
          className="flex flex-col items-start justify-between gap-8 border border-grid-line-dark bg-obsidian-elevated p-8 sm:p-12 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-contact-lilac" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-telemetry text-brass">
                05 / BOOK A FREE SITE VISIT
              </span>
            </div>

            <h2
              id="cta-heading"
              className="font-display text-3xl font-bold leading-[1.05] tracking-architectural text-canvas sm:text-4xl lg:text-[2.85rem]"
            >
              Ready to start your project?
              <span className="mt-1 block text-contact-lilac">Talk to our team today.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-canvas/80">
              Our senior engineer will inspect your space, review your requirements, and send a clear, no-obligation quote within 24 hours.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2.5 bg-white px-6 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-contact-lilac"
            >
              <span>Request a Quotation</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2.5 border border-grid-line-dark bg-obsidian px-6 py-4 text-sm font-semibold text-canvas transition-colors hover:border-contact-lilac hover:text-contact-lilac"
            >
              <Phone className="h-4 w-4 text-contact-lilac" aria-hidden="true" />
              <span>{SITE_CONFIG.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
