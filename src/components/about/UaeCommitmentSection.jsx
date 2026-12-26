import { UAE_COMMITMENT_DATA } from '../../data/aboutData';
import { SectionReveal } from '../MotionPrimitives';

export function UaeCommitmentSection() {
  return (
    <section
      aria-labelledby="uae-commitment-heading"
      className="relative overflow-hidden border-b border-white/15 bg-[#652879] pb-14 pt-10 text-canvas lg:pb-20 lg:pt-12"
    >
      {/* Low-Contrast Architectural UAE Outline Backdrop */}
      <svg
        viewBox="0 0 800 500"
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-1/2 h-[420px] w-auto -translate-y-1/2 opacity-[0.14] lg:right-8 lg:h-[520px]"
      >
        <path
          d="M 110 385 L 250 370 L 345 335 L 430 295 L 515 245 L 585 185 L 635 125 L 675 95 L 685 155 L 645 215 L 670 255 L 620 315 L 545 340 L 490 385 L 365 415 L 185 430 Z"
          fill="none"
          stroke="#C4ACCE"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="515" cy="245" r="5" fill="#C4ACCE" />
        <circle cx="430" cy="295" r="4" fill="#C4ACCE" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionReveal>
              <span className="font-mono text-xs uppercase tracking-telemetry text-contact-lilac">
                {UAE_COMMITMENT_DATA.label}
              </span>
              <h2
                id="uae-commitment-heading"
                className="mt-4 font-display text-3xl font-bold leading-[1.04] tracking-architectural text-white sm:text-5xl"
              >
                <span className="block">{UAE_COMMITMENT_DATA.headingLine1}</span>
                <span className="mt-1 block font-normal italic text-contact-lilac">
                  {UAE_COMMITMENT_DATA.headingLine2}
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
                {UAE_COMMITMENT_DATA.body}
              </p>

              <ul className="mt-8 flex flex-wrap gap-2.5 border-t border-white/15 pt-7">
                {UAE_COMMITMENT_DATA.sectors.map((sector) => (
                  <li
                    key={sector}
                    className="border border-white/20 bg-contact-plum/60 px-4 py-2 font-mono text-xs text-white"
                  >
                    {sector}
                  </li>
                ))}
              </ul>
            </SectionReveal>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian shadow-architectural">
              <img
                src={UAE_COMMITMENT_DATA.src}
                alt={UAE_COMMITMENT_DATA.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
