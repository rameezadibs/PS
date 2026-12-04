import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { ABOUT_HERO_DATA } from '../../data/aboutData';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function AboutHeroSection() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxFast = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);
  const parallaxSlow = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <section
      ref={containerRef}
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden border-b border-grid-line bg-canvas pb-6 pt-8 sm:pb-8 sm:pt-12 lg:pb-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Ivory Editorial Label */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: PRECISION_EASE }}
          className="mb-6 flex items-center justify-between gap-4"
        >
          <span className="inline-flex items-center gap-2.5 border border-ink/15 bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-telemetry text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden="true" />
            {ABOUT_HERO_DATA.floatingLabel}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-telemetry text-ink-muted sm:block">
            3-PANEL ARCHITECTURAL STUDY · UAE
          </span>
        </motion.div>

        {/* Three-Panel Architectural Composition with Thin Ivory Divisions */}
        <div className="relative">
          <div className="flex flex-col gap-2 bg-canvas lg:h-[540px] lg:flex-row lg:gap-2.5">
            {ABOUT_HERO_DATA.panels.map((panel, idx) => {
              const yMotion = idx === 1 ? parallaxSlow : parallaxFast;
              return (
                <figure
                  key={panel.id}
                  className={cn(
                    'relative h-[240px] w-full overflow-hidden bg-obsidian sm:h-[320px] lg:h-full',
                    panel.widthClass
                  )}
                >
                  <motion.div
                    initial={prefersReduced ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.14,
                      ease: PRECISION_EASE,
                    }}
                    className="h-full w-full"
                  >
                    <motion.div
                      style={prefersReduced ? undefined : { y: yMotion }}
                      className="h-[112%] w-full -mt-[4%]"
                    >
                      <Picture
                        srcBase={panel.imageBase}
                        alt={panel.alt}
                        priority
                        sizes="(min-width: 1024px) 36vw, 96vw"
                        className="h-full w-full"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Scrim for editorial headline readability */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-obsidian/15"
                    aria-hidden="true"
                  />

                  {/* Architectural Annotation */}
                  <figcaption className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-canvas">
                    <span className="font-mono text-[10px] uppercase tracking-telemetry text-canvas/85">
                      {panel.annotation}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Overlaid Editorial Heading Spanning Panel Boundaries */}
          <div className="pointer-events-none relative z-10 -mt-10 px-2 sm:-mt-14 sm:px-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:px-10">
            <div className="max-w-4xl bg-obsidian/70 p-5 backdrop-blur-xs sm:p-7 lg:bg-transparent lg:p-0">
              <h1
                id="about-hero-heading"
                className="font-display text-4xl font-bold leading-[0.95] tracking-architectural text-canvas drop-shadow-sm sm:text-6xl lg:text-[5rem]"
              >
                <span className="block">{ABOUT_HERO_DATA.headlineLine1}</span>
                <span className="mt-1 block font-normal italic text-canvas/95">
                  {ABOUT_HERO_DATA.headlineLine2}
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* Offset Editorial Description & Vertical Scroll Indicator */}
        <div className="mt-10 grid items-end gap-8 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#who-we-are"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('who-we-are')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-telemetry text-ink-secondary transition-colors hover:text-royal"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-ink/20 transition-colors group-hover:border-royal">
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </span>
              <span>Scroll Story</span>
            </a>
          </div>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: PRECISION_EASE }}
            className="text-lg leading-relaxed text-ink sm:text-xl lg:col-span-8 lg:pl-6"
          >
            {ABOUT_HERO_DATA.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
