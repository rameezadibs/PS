import { SERVICES_COMMITMENTS_DATA } from '../../data/services';
import { SectionReveal } from '../MotionPrimitives';

export function WhyServicesSection() {
  return (
    <section
      aria-labelledby="why-services-heading"
      className="border-b border-grid-line bg-contact-ivory py-8 font-manrope text-contact-charcoal md:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionReveal>
              <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
                WHY PS TECHNICAL SERVICES
              </span>
              <h2
                id="why-services-heading"
                className="mt-3 font-editorial text-4xl font-semibold leading-[1.02] tracking-tight text-contact-charcoal sm:text-5xl"
              >
                {SERVICES_COMMITMENTS_DATA.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-contact-charcoal/80 sm:text-base">
                {SERVICES_COMMITMENTS_DATA.description}
              </p>
            </SectionReveal>
          </div>

          <ul className="grid divide-y divide-contact-charcoal/15 border-y border-contact-charcoal/15 sm:grid-cols-2 sm:gap-x-8 lg:col-span-7">
            {SERVICES_COMMITMENTS_DATA.commitments.map((item, idx) => (
              <li key={item} className="flex items-baseline gap-4 py-3.5">
                <span className="font-mono text-xs text-contact-royal">
                  0{idx + 1}
                </span>
                <span className="font-editorial text-2xl font-semibold text-contact-charcoal">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
