import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../../data/services';
import { buildWhatsAppUrl } from '../../data/contactInfo';
import { Picture } from '../Picture';
import { ServiceScopeAccordion } from './ServiceScopeAccordion';

const CATEGORY_META = SERVICE_CATEGORIES.find((c) => c.id === 'interior-finishing');
const CATEGORY_SERVICES = SERVICES_LIST.filter((s) => s.category === 'interior-finishing');

export function FinishingCategorySection() {
  return (
    <section
      id="interior-finishing"
      aria-labelledby="finishing-category-heading"
      className="scroll-mt-32 border-b border-grid-line bg-white py-10 font-manrope text-contact-charcoal md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="grid gap-5 pb-6 md:pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
              {CATEGORY_META.sectionNumber}
            </span>
            <h2
              id="finishing-category-heading"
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

        {/* Material-Inspired Three Adjoining Photographic Columns */}
        <div className="grid divide-y divide-contact-charcoal/15 border-y border-contact-charcoal/15 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {CATEGORY_SERVICES.map((service) => (
            <article
              key={service.id}
              id={service.anchorId}
              className="scroll-mt-36 flex flex-col justify-between p-0 py-6 lg:px-6 lg:py-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <div className="aspect-[16/11] w-full overflow-hidden bg-contact-plum">
                  <Picture
                    srcBase={service.imageBase}
                    alt={service.alt}
                    sizes="(min-width: 1024px) 30vw, 95vw"
                    className="h-full w-full"
                  />
                </div>

                <div className="mt-6 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-telemetry text-contact-royal">
                    SERVICE {service.number}
                  </span>
                  <span className="h-px flex-1 bg-contact-charcoal/15" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-editorial text-2xl font-semibold text-contact-charcoal sm:text-3xl">
                  {service.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-contact-charcoal/80">
                  {service.description}
                </p>

                <div className="mt-5">
                  <ServiceScopeAccordion scope={service.scope} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to={`/services/${service.id}`}
                    className="inline-flex items-center gap-2 bg-contact-royal px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum"
                  >
                    <span>Explore Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${service.id}`}
                    className="inline-flex items-center border border-contact-charcoal/25 px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
                  >
                    <span>Request a Quotation</span>
                  </Link>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello PS Technical Services, I would like to enquire about your ${service.name} services. Please provide further information.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-wider text-contact-charcoal/70 hover:text-contact-royal"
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
