import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../../data/services';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { Picture } from '../Picture';
import { ServiceScopeAccordion } from './ServiceScopeAccordion';
import { cn } from '../../utils/cn';

const CATEGORY_META = SERVICE_CATEGORIES.find((c) => c.id === 'renovation-remodeling');
const CATEGORY_SERVICES = SERVICES_LIST.filter((s) => s.category === 'renovation-remodeling');

export function RenovationCategorySection() {
  const featured = CATEGORY_SERVICES[0];
  const remaining = CATEGORY_SERVICES.slice(1);

  return (
    <section
      id="renovation-remodeling"
      aria-labelledby="renovation-category-heading"
      className="scroll-mt-32 border-b border-grid-line bg-contact-ivory py-10 font-manrope text-contact-charcoal md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="grid gap-5 border-b border-contact-charcoal/15 pb-6 md:pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
              {CATEGORY_META.sectionNumber}
            </span>
            <h2
              id="renovation-category-heading"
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

        {/* Service 01 — Featured Primary Landscape Showcase */}
        <article
          id={featured.anchorId}
          className="scroll-mt-36 mt-8 grid gap-6 border-b border-contact-charcoal/15 pb-8 md:pb-10 lg:grid-cols-12 lg:items-center lg:gap-8"
        >
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden bg-contact-plum shadow-architectural">
              <Picture
                srcBase={featured.imageBase}
                alt={featured.alt}
                sizes="(min-width: 1024px) 58vw, 95vw"
                className="h-full w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-telemetry text-contact-royal">
              SERVICE {featured.number} · FEATURED
            </span>
            <h3 className="mt-2 font-editorial text-3xl font-semibold text-contact-charcoal sm:text-4xl">
              {featured.name}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-contact-charcoal/80 sm:text-base">
              {featured.description}
            </p>

            <div className="mt-6">
              <ServiceScopeAccordion scope={featured.scope} defaultOpen />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Link
                to={`/services/${featured.id}`}
                className="inline-flex items-center gap-2 bg-contact-royal px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum"
              >
                <span>Explore Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={`/contact?service=${featured.id}`}
                className="inline-flex items-center gap-2 border border-contact-charcoal/25 bg-surface px-4 py-3 text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
              >
                <span>Request a Quotation</span>
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hello PS Technical Services, I would like to enquire about your ${featured.name} services. Please provide further information.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-contact-charcoal hover:text-contact-royal"
              >
                WhatsApp ↗
              </a>
            </div>
          </div>
        </article>

        {/* Services 02–07 — Alternating Architectural Catalogue */}
        <div className="divide-y divide-contact-charcoal/15">
          {remaining.map((service, idx) => {
            const reverseOrder = idx % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.anchorId}
                className="scroll-mt-36 grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div
                  className={cn(
                    'lg:col-span-5',
                    reverseOrder ? 'lg:order-2' : 'lg:order-1'
                  )}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-contact-plum shadow-architectural">
                    <Picture
                      srcBase={service.imageBase}
                      alt={service.alt}
                      sizes="(min-width: 1024px) 40vw, 95vw"
                      className="h-full w-full"
                    />
                  </div>
                </div>

                <div
                  className={cn(
                    'lg:col-span-7',
                    reverseOrder ? 'lg:order-1' : 'lg:order-2'
                  )}
                >
                  <span className="font-mono text-xs uppercase tracking-telemetry text-contact-royal">
                    SERVICE {service.number}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-contact-charcoal sm:text-3xl">
                    {service.name}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-contact-charcoal/80 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-5 max-w-2xl">
                    <ServiceScopeAccordion scope={service.scope} />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-flex items-center gap-2 bg-contact-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-royal"
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${service.id}`}
                      className="inline-flex items-center gap-2 border border-contact-charcoal/25 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
                    >
                      <span>Request a Quotation</span>
                    </Link>
                    <a
                      href={buildWhatsAppUrl(
                        `Hello PS Technical Services, I would like to enquire about your ${service.name} services. Please provide further information.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-wider text-contact-charcoal/75 hover:text-contact-royal"
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
