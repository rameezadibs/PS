import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, ChevronDown, MessageSquare, Phone } from 'lucide-react';
import { SERVICES_LIST } from '../../data/services';
import { VERIFIED_CONTACT, buildWhatsAppUrl } from '../../data/contactInfo';
import { Picture } from '../Picture';
import { SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';
import { ServiceScopeAccordion } from './ServiceScopeAccordion';

export function ServiceOverviewSection({ service, dark = false }) {
  return (
    <section
      aria-labelledby="service-overview-heading"
      className={cn(
        'border-b py-8 md:py-10 lg:py-12',
        dark ? 'border-white/15 bg-contact-plum text-white' : 'border-grid-line bg-surface text-contact-charcoal'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <SectionReveal className="lg:col-span-7">
            <span
              className={cn(
                'font-mono text-[11px] font-semibold uppercase tracking-[0.2em]',
                dark ? 'text-contact-lilac' : 'text-contact-royal'
              )}
            >
              01 · Service Overview
            </span>
            <h2
              id="service-overview-heading"
              className="mt-2 font-editorial text-3xl font-semibold leading-tight sm:text-4xl"
            >
              Scope, Execution &amp; Practical Value
            </h2>

            <div
              className={cn(
                'mt-4 space-y-3 font-manrope text-base leading-relaxed',
                dark ? 'text-contact-lilac/90' : 'text-ink-secondary'
              )}
            >
              {service.overview.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Benefits */}
            <div
              className={cn(
                'mt-6 border-t pt-5',
                dark ? 'border-white/15' : 'border-grid-line'
              )}
            >
              <h3 className="font-manrope text-xs font-bold uppercase tracking-[0.18em]">
                Key Project Advantages
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <CheckCircle2
                      className={cn(
                        'mt-0.5 h-4 w-4 shrink-0',
                        dark ? 'text-contact-lilac' : 'text-contact-royal'
                      )}
                      aria-hidden="true"
                    />
                    <span className={dark ? 'text-white/90' : 'text-ink-secondary'}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>

          {/* Right Column: Ideal Property Applications & Expandable Technical Scope */}
          <SectionReveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div
              className={cn(
                'border p-6',
                dark
                  ? 'border-white/15 bg-white/5'
                  : 'border-grid-line bg-contact-ivory'
              )}
            >
              <span
                className={cn(
                  'font-mono text-[11px] font-semibold uppercase tracking-[0.18em]',
                  dark ? 'text-contact-lilac' : 'text-contact-royal'
                )}
              >
                Ideal For Properties Across UAE
              </span>
              <ul className="mt-4 divide-y divide-grid-line/40">
                {service.applications.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between py-2.5 font-manrope text-sm font-medium"
                  >
                    <span>{item}</span>
                    <ArrowUpRight
                      className={cn(
                        'h-3.5 w-3.5',
                        dark ? 'text-contact-lilac' : 'text-contact-royal'
                      )}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                'border p-6',
                dark ? 'border-white/15 bg-white/5' : 'border-grid-line bg-canvas'
              )}
            >
              <ServiceScopeAccordion
                scope={service.scope}
                defaultOpen
                dark={dark}
                label="What This Service Typically Covers"
              />
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

export function ServiceProcessTimeline({ service, dark = false }) {
  return (
    <section
      aria-labelledby="service-process-heading"
      className={cn(
        'border-b py-8 md:py-10 lg:py-12',
        dark ? 'border-white/15 bg-[#652879] text-white' : 'border-grid-line bg-contact-ivory text-contact-charcoal'
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span
            className={cn(
              'font-mono text-[11px] font-semibold uppercase tracking-[0.2em]',
              dark ? 'text-contact-lilac' : 'text-contact-royal'
            )}
          >
            03 · Structured Delivery
          </span>
          <h2
            id="service-process-heading"
            className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl"
          >
            How PS Technical Services Executes {service.name}
          </h2>
        </SectionReveal>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-8 lg:grid-cols-4">
          {service.process.map((phase, index) => (
            <SectionReveal
              key={phase.step}
              delay={index * 0.05}
              className={cn(
                'flex flex-col justify-between border p-5',
                dark
                  ? 'border-white/15 bg-contact-plum/60'
                  : 'border-grid-line bg-surface'
              )}
            >
              <div>
                <span
                  className={cn(
                    'font-mono text-2xl font-semibold',
                    dark ? 'text-contact-lilac' : 'text-contact-royal'
                  )}
                >
                  {phase.step}
                </span>
                <h3 className="mt-4 font-manrope text-base font-bold">
                  {phase.title}
                </h3>
                <p
                  className={cn(
                    'mt-2.5 font-manrope text-sm leading-relaxed',
                    dark ? 'text-white/90' : 'text-ink-secondary'
                  )}
                >
                  {phase.detail}
                </p>
              </div>
              <div
                className={cn(
                  'mt-6 h-[2px] w-10',
                  dark ? 'bg-contact-lilac/50' : 'bg-contact-royal/40'
                )}
                aria-hidden="true"
              />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceFaqSection({ service }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      aria-labelledby="service-faq-heading"
      className="border-b border-grid-line bg-surface py-8 text-contact-charcoal md:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-contact-royal">
            04 · Frequently Asked Questions
          </span>
          <h2
            id="service-faq-heading"
            className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl"
          >
            Common Questions About {service.name}
          </h2>
        </SectionReveal>

        <div className="mt-6 divide-y divide-grid-line border-y border-grid-line">
          {service.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left font-manrope text-base font-semibold text-contact-charcoal transition-colors hover:text-contact-royal focus-visible:outline-none focus-visible:text-contact-royal"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-contact-royal transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="pb-4 font-manrope text-sm leading-relaxed text-ink-secondary">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RelatedServicesSection({ relatedSlugs = [] }) {
  const related = relatedSlugs
    .map((slug) => SERVICES_LIST.find((s) => s.id === slug))
    .filter(Boolean);

  if (related.length === 0) return null;

  return (
    <section
      aria-labelledby="related-services-heading"
      className="border-b border-grid-line bg-contact-ivory py-8 text-contact-charcoal md:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-contact-royal">
              Complementary Trades
            </span>
            <h2
              id="related-services-heading"
              className="mt-1.5 font-editorial text-3xl font-semibold sm:text-4xl"
            >
              Related Technical &amp; Renovation Services
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-royal transition-colors hover:text-contact-plum"
          >
            <span>Explore All 18 Services</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-8 lg:grid-cols-4">
          {related.map((item) => (
            <Link
              key={item.id}
              to={`/services/${item.id}`}
              className="group flex flex-col justify-between border border-grid-line bg-surface transition-all hover:border-contact-royal hover:shadow-md"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-grid-line bg-contact-ivory">
                  <Picture
                    srcBase={item.imageBase}
                    alt={item.alt}
                    width={640}
                    height={400}
                    sizes="(min-width: 1024px) 24vw, 50vw"
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-contact-royal">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-1.5 font-editorial text-xl font-semibold text-contact-charcoal group-hover:text-contact-royal">
                    {item.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 font-manrope text-xs leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-grid-line px-5 py-3 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-royal">
                <span>Explore Service</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceDetailCta({ service }) {
  const contactHref = `/contact?service=${encodeURIComponent(service.slug)}`;
  const whatsappHref = buildWhatsAppUrl(
    `Hello PS Technical Services, I would like to request a consultation for ${service.name}.`
  );

  return (
    <section
      aria-label={`${service.name} Consultation CTA`}
      className="bg-[#652879] py-8 text-white md:py-10 lg:py-14"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-contact-lilac">
          PS Technical Services · {service.categoryLabel}
        </span>
        <h2 className="mt-3 font-editorial text-3xl font-semibold leading-tight text-white sm:text-5xl">
          Planning {service.name} for Your Property?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl font-manrope text-base leading-relaxed text-white/90">
          Share your location, property details and scope goals with our team in the UAE for a tailored consultation and quotation.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-7">
          <Link
            to={contactHref}
            className="group inline-flex items-center gap-2.5 bg-white px-7 py-4 font-manrope text-xs font-bold uppercase tracking-wider text-[#652879] transition-colors hover:bg-contact-lilac hover:text-contact-plum"
          >
            <span>Request a Quotation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/30 px-6 py-4 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-contact-lilac hover:text-contact-lilac"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>

          <a
            href={VERIFIED_CONTACT.phoneHref}
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-4 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-lilac transition-colors hover:border-white hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{VERIFIED_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
