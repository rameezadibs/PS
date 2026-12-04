import { EXPERIENCE_DATA } from '../../data/aboutData';

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="relative overflow-hidden border-b border-grid-line-dark bg-plum py-16 text-canvas lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Massive 09+ Display Numeral */}
          <div className="lg:col-span-6">
            <div className="relative flex items-center justify-center lg:justify-start">
              <span
                aria-label="09+ Years of Craftsmanship"
                style={{
                  backgroundImage: `linear-gradient(rgba(43, 19, 56, 0.15), rgba(43, 19, 56, 0.15)), url(${EXPERIENCE_DATA.maskImage.imageBase}.webp)`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  WebkitTextStroke: '1.5px rgba(244, 241, 234, 0.45)',
                }}
                className="inline-block select-none whitespace-nowrap font-display text-[8.5rem] font-bold leading-none tracking-[-0.05em] sm:text-[12.5rem] lg:text-[15rem]"
              >
                {EXPERIENCE_DATA.number}
              </span>
            </div>
          </div>

          {/* Supporting Narrative & Sector Labels */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-telemetry text-brass">
              NINE YEARS OF CRAFTSMANSHIP
            </span>

            <h2
              id="experience-heading"
              className="mt-4 font-display text-3xl font-bold leading-[1.06] tracking-architectural text-canvas sm:text-4xl lg:text-[2.75rem]"
            >
              <span className="block">{EXPERIENCE_DATA.headingLine1}</span>
              <span className="mt-1 block font-normal italic text-canvas/90">
                {EXPERIENCE_DATA.headingLine2}
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-canvas/85 sm:text-lg">
              {EXPERIENCE_DATA.body}
            </p>

            <ul className="mt-8 grid grid-cols-2 gap-3 border-t border-canvas/15 pt-7">
              {EXPERIENCE_DATA.labels.map((label) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-canvas/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 bg-brass" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
