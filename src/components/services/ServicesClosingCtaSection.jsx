import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_CLOSING_CTA } from '../../data/services';
import { buildWhatsAppUrl, VERIFIED_CONTACT } from '../../data/contactInfo';
import { Picture } from '../Picture';

export function ServicesClosingCtaSection() {
  const whatsappHref = buildWhatsAppUrl(VERIFIED_CONTACT.defaultWhatsappMessage);

  return (
    <section
      aria-labelledby="services-closing-heading"
      className="bg-contact-plum py-8 font-manrope text-contact-ivory md:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              id="services-closing-heading"
              className="font-editorial text-4xl font-semibold leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-[4rem]"
            >
              <span className="block">{SERVICES_CLOSING_CTA.headingLine1}</span>
              <span className="mt-1 block italic text-contact-lilac">
                {SERVICES_CLOSING_CTA.headingLine2}
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-contact-ivory/85 sm:text-lg">
              {SERVICES_CLOSING_CTA.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={SERVICES_CLOSING_CTA.primaryCta.to}
                className="inline-flex items-center gap-2.5 bg-contact-ivory px-7 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-white"
              >
                <span>{SERVICES_CLOSING_CTA.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-contact-lilac/45 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>{SERVICES_CLOSING_CTA.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 text-contact-lilac" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] w-full overflow-hidden border border-white/15 bg-contact-charcoal shadow-architectural">
              <Picture
                srcBase={SERVICES_CLOSING_CTA.image.imageBase}
                alt={SERVICES_CLOSING_CTA.image.alt}
                sizes="(min-width: 1024px) 40vw, 95vw"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
