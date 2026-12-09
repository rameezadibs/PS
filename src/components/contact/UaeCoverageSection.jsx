import { UAE_COVERAGE_DATA } from '../../data/contactData';
import { SectionReveal } from '../MotionPrimitives';

export function UaeCoverageSection() {
  return (
    <section
      aria-labelledby="uae-coverage-heading"
      className="relative overflow-hidden border-b border-grid-line bg-contact-ivory py-16 font-manrope text-contact-charcoal lg:py-20"
    >
      {/* Subtle Architectural UAE Outline Backdrop */}
      <svg
        viewBox="0 0 800 500"
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 h-[340px] w-auto -translate-y-1/2 opacity-[0.09] lg:right-12 lg:h-[420px]"
      >
        <path
          d="M 110 385 L 250 370 L 345 335 L 430 295 L 515 245 L 585 185 L 635 125 L 675 95 L 685 155 L 645 215 L 670 255 L 620 315 L 545 340 L 490 385 L 365 415 L 185 430 Z"
          fill="none"
          stroke="#652879"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
              SERVICE COVERAGE
            </span>
            <h2
              id="uae-coverage-heading"
              className="mt-3 font-editorial text-4xl font-semibold leading-[1.04] tracking-tight text-contact-charcoal sm:text-5xl"
            >
              {UAE_COVERAGE_DATA.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-contact-charcoal/80 sm:text-lg">
              {UAE_COVERAGE_DATA.description}
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block border-b-2 border-contact-royal pb-2 font-editorial text-2xl font-semibold italic text-contact-royal sm:text-3xl">
              {UAE_COVERAGE_DATA.prominentLabel}
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
