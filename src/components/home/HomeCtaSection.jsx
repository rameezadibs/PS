import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

const SERVICE_OPTIONS = [
  'Air Conditioning (HVAC)',
  'Electrical & Lighting',
  'Interior Fit-Out',
  'Plumbing & Fire Safety',
  '24/7 Maintenance (AMC)',
];

export function HomeCtaSection() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleCopyContact = async () => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(`${SITE_CONFIG.phone} | ${SITE_CONFIG.email}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `Site Visit & Quote Request — ${selectedService}`
  )}&body=${encodeURIComponent(
    `Hello PS Technical Services,\n\nI would like to schedule a site visit / request a quote for: ${selectedService}.\n\nLocation:\nTimeline:\n`
  )}`;

  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="relative overflow-hidden border-b border-grid-line-dark bg-obsidian py-16 text-canvas lg:py-24"
    >
      {/* Subtle Copper Architectural Glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: PRECISION_EASE }}
          className="grid items-center gap-10 border border-grid-line-dark bg-obsidian-elevated p-6 sm:p-10 lg:grid-cols-12 lg:p-12"
        >
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs uppercase tracking-telemetry text-brass">
                05 / BOOK A FREE SITE VISIT
              </span>
            </div>

            <h2
              id="cta-heading"
              className="font-display text-3xl font-bold leading-[1.05] tracking-architectural text-canvas sm:text-4xl lg:text-[2.85rem]"
            >
              Ready to start your project?
              <span className="mt-1 block text-accent">Talk to our team today.</span>
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-canvas/80">
              Our senior engineer will inspect your space, review your requirements, and send a clear, no-obligation quote within 24 hours.
            </p>

            {/* Quick Service Selector */}
            <div className="mt-7">
              <p className="font-mono text-[10px] uppercase tracking-telemetry text-canvas/60">
                Select What You Need
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((option) => {
                  const active = option === selectedService;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSelectedService(option)}
                      aria-pressed={active}
                      className={cn(
                        'px-3.5 py-2 text-xs font-medium transition-colors',
                        active
                          ? 'bg-surface text-ink'
                          : 'border border-grid-line-dark bg-obsidian text-canvas/75 hover:border-canvas/40 hover:text-canvas'
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Direct Action Panel */}
          <div className="flex flex-col gap-3.5 border-t border-grid-line-dark pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <a
              href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
              className="group flex items-center justify-between bg-surface px-6 py-4 text-ink transition-colors hover:bg-accent hover:text-white"
            >
              <span className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent transition-colors group-hover:text-white" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider opacity-70">
                    Call Direct (24/7)
                  </span>
                  <span className="font-display text-base font-bold">{SITE_CONFIG.phone}</span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <a
              href={mailtoHref}
              className="group flex items-center justify-between border border-grid-line-dark bg-obsidian px-6 py-4 text-canvas transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-canvas/60">
                    Email Quote Request
                  </span>
                  <span className="font-display text-sm font-semibold sm:text-base">
                    {selectedService}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-brass transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyContact}
              className="inline-flex items-center justify-center gap-2 border border-grid-line-dark px-4 py-2.5 font-mono text-xs text-canvas/70 transition-colors hover:border-canvas/40 hover:text-canvas"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Phone &amp; Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Phone &amp; Email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
