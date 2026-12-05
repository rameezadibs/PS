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
      className="relative overflow-hidden border-b border-grid-line bg-canvas pb-8 pt-6 sm:pb-10 sm:pt-10 lg:pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Ivory Editorial Label */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: PRECISION_EASE }}
          className="mb-5 flex items-center justify-between gap-4 sm:mb-6"
        >
          <span className="inline-flex items-center gap-2.5 border border-ink/15 bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-telemetry text-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden="true" />
            {ABOUT_HERO_DATA.floatingLabel}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-telemetry text-ink-muted sm:block">
            3-PANEL ARCHITECTURAL STUDY · UAE
          </span>
        </motion.div>

        {/* Mobile/Tablet Clean Heading (Above Panels for Zero Overlap) */}
        <div className="mb-6 lg:hidden">
          <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-architectural text-ink sm:text-5xl">
            <span className="block">{ABOUT_HERO_DATA.headlineLine1}</span>
            <span className="mt-1 block font-normal italic text-royal">
              {ABOUT_HERO_DATA.headlineLine2}
            </span>
          </h1>
        </div>

        {/* Three-Panel Architectural Composition with Thin Ivory Divisions */}
        <div className="relative">
          <div className="grid h-[220px] grid-cols-3 gap-1.5 bg-canvas sm:h-[320px] sm:gap-2 lg:flex lg:h-[540px] lg:flex-row lg:gap-2.5">
            {ABOUT_HERO_DATA.panels.map((panel, idx) => {
              const yMotion = idx === 1 ? parallaxSlow : parallaxFast;
              return (
                <figure
                  key={panel.id}
                  className={cn(
                    'relative h-full w-full overflow-hidden bg-obsidian',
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
                        sizes="(min-width: 1024px) 36vw, 33vw"
                        className="h-full w-full"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Scrim for editorial headline readability */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/25 to-obsidian/15"
                    aria-hidden="true"
                  />

                  {/* Architectural Annotation (Desktop & Tablet) */}
                  <figcaption className="absolute bottom-3 left-3 right-3 hidden items-center justify-between gap-2 text-canvas sm:flex lg:bottom-3.5 lg:left-4 lg:right-4">
                    <span className="font-mono text-[9px] uppercase tracking-telemetry text-canvas/85 lg:text-[10px]">
                      {panel.annotation}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Desktop Overlaid Editorial Heading Spanning Panel Boundaries */}
          <div className="pointer-events-none hidden lg:absolute lg:inset-x-0 lg:top-1/2 lg:z-10 lg:block lg:-translate-y-1/2 lg:px-10">
            <div className="max-w-4xl">
              <h1
                id="about-hero-heading"
                className="font-display text-[5rem] font-bold leading-[0.95] tracking-architectural text-canvas drop-shadow-sm"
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
        <div className="mt-7 grid items-end gap-6 sm:mt-10 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <div className="order-2 lg:order-1 lg:col-span-4">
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
            className="order-1 text-base leading-relaxed text-ink sm:text-xl lg:order-2 lg:col-span-8 lg:pl-6"
          >
            {ABOUT_HERO_DATA.description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
