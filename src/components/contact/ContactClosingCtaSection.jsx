import { ArrowUpRight, Phone } from 'lucide-react';
import { CONTACT_CLOSING_CTA } from '../../data/contactData';
import { buildWhatsAppUrl, VERIFIED_CONTACT } from '../../data/contactInfo';

export function ContactClosingCtaSection() {
  const whatsappHref = buildWhatsAppUrl(VERIFIED_CONTACT.defaultWhatsappMessage);

  return (
    <section
      aria-labelledby="contact-closing-heading"
      className="relative overflow-hidden bg-contact-royal py-20 font-manrope text-white lg:py-28"
    >
      {/* Subtle Oversized PS Monogram Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 bottom-0 select-none font-display text-[14rem] font-bold leading-[0.8] text-transparent sm:text-[20rem] lg:right-12 lg:text-[25rem]"
        style={{ WebkitTextStroke: '1px rgba(245, 241, 236, 0.12)' }}
      >
        PS
      </div>

      {/* Subtle Architectural Line Drawings */}
      <svg
        viewBox="0 0 1200 260"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
      >
        <path
          d="M 0 60 H 420 L 500 140 H 1200"
          fill="none"
          stroke="#C4ACCE"
          strokeWidth="1"
        />
        <line x1="900" y1="0" x2="900" y2="260" stroke="#C4ACCE" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id="contact-closing-heading"
            className="font-editorial text-4xl font-semibold leading-[0.96] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]"
          >
            <span className="block">{CONTACT_CLOSING_CTA.headingLine1}</span>
            <span className="mt-1 block italic text-contact-lilac">
              {CONTACT_CLOSING_CTA.headingLine2}
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-contact-ivory/85 sm:text-lg">
            {CONTACT_CLOSING_CTA.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-contact-ivory px-7 py-4 text-sm font-semibold text-contact-plum transition-colors hover:bg-white"
            >
              <span>{CONTACT_CLOSING_CTA.primaryCtaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={VERIFIED_CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 border border-contact-lilac/45 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-contact-lilac" aria-hidden="true" />
              <span>{CONTACT_CLOSING_CTA.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
