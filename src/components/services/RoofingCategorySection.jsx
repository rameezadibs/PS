import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../../data/services';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { Picture } from '../Picture';
import { ServiceScopeAccordion } from './ServiceScopeAccordion';

const CATEGORY_META = SERVICE_CATEGORIES.find((c) => c.id === 'roofing-waterproofing');
const CATEGORY_SERVICES = SERVICES_LIST.filter((s) => s.category === 'roofing-waterproofing');

export function RoofingCategorySection() {
  return (
    <section
      id="roofing-waterproofing"
      aria-labelledby="roofing-category-heading"
      className="scroll-mt-32 relative overflow-hidden border-b border-grid-line bg-contact-ivory py-10 font-manrope text-contact-charcoal md:py-12 lg:py-14"
    >
      {/* Subtle Roof Cross-Section Line Graphic */}
      <svg
        viewBox="0 0 1200 180"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 w-full opacity-25"
      >
        <path
          d="M 0 120 L 320 40 L 640 120 L 960 55 L 1200 110"
          fill="none"
          stroke="#652879"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="grid gap-5 border-b border-contact-charcoal/15 pb-6 md:pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
              {CATEGORY_META.sectionNumber}
            </span>
            <h2
              id="roofing-category-heading"
              className="mt-3 font-editorial text-4xl font-semibold leading-[1.02] tracking-tight text-contact-charcoal sm:text-5xl"
            >
              {CATEGORY_META.title}
            </h2>
            <p className="mt-2 font-editorial text-2xl italic text-contact-royal">
              {CATEGORY_META.subtitle}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-contact-charcoal/80 sm:text-base lg:col-span-5">
            {CATEGORY_META.description}
          </p>
        </div>

        {/* Wide Contrasting Two-Panel Technical Composition */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {CATEGORY_SERVICES.map((service, idx) => (
            <article
              key={service.id}
              id={service.anchorId}
              className={
                idx === 0
                  ? 'scroll-mt-36 flex flex-col justify-between border border-contact-charcoal/15 bg-white p-6 sm:p-8 lg:col-span-7'
                  : 'scroll-mt-36 flex flex-col justify-between border border-contact-charcoal/15 bg-contact-plum p-6 text-contact-ivory sm:p-8 lg:col-span-5'
              }
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-contact-charcoal">
                  <Picture
                    srcBase={service.imageBase}
                    alt={service.alt}
                    sizes="(min-width: 1024px) 48vw, 95vw"
                    className="h-full w-full"
                  />
                </div>

                <span
                  className={
                    idx === 0
                      ? 'mt-6 block font-mono text-xs uppercase tracking-telemetry text-contact-royal'
                      : 'mt-6 block font-mono text-xs uppercase tracking-telemetry text-contact-lilac'
                  }
                >
                  SERVICE {service.number}
                </span>

                <h3
                  className={
                    idx === 0
                      ? 'mt-2 font-editorial text-3xl font-semibold text-contact-charcoal'
                      : 'mt-2 font-editorial text-3xl font-semibold text-white'
                  }
                >
                  {service.name}
                </h3>

                <p
                  className={
                    idx === 0
                      ? 'mt-3 text-sm leading-relaxed text-contact-charcoal/80 sm:text-base'
                      : 'mt-3 text-sm leading-relaxed text-contact-ivory/85 sm:text-base'
                  }
                >
                  {service.description}
                </p>

                <div className="mt-5">
                  <ServiceScopeAccordion scope={service.scope} defaultOpen dark={idx === 1} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to={`/services/${service.id}`}
                  className={
                    idx === 0
                      ? 'inline-flex items-center gap-2 bg-contact-royal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum'
                      : 'inline-flex items-center gap-2 bg-contact-ivory px-5 py-3 text-xs font-semibold uppercase tracking-wider text-contact-plum transition-colors hover:bg-white'
                  }
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to={`/contact?service=${service.id}`}
                  className={
                    idx === 0
                      ? 'inline-flex items-center border border-contact-charcoal/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal'
                      : 'inline-flex items-center border border-white/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-contact-lilac hover:text-contact-lilac'
                  }
                >
                  <span>Request a Quotation</span>
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    `Hello PS Technical Services, I would like to enquire about your ${service.name} services. Please provide further information.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    idx === 0
                      ? 'font-mono text-xs uppercase tracking-wider text-contact-charcoal/75 hover:text-contact-royal'
                      : 'font-mono text-xs uppercase tracking-wider text-contact-lilac hover:text-white'
                  }
                >
                  WhatsApp ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
