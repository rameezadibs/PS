import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { SERVICES_HERO_DATA } from '../../data/services';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';

export function ServicesHeroSection() {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const scrollToDirectory = (e) => {
    e.preventDefault();
    document.getElementById('service-directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={heroRef}
      aria-labelledby="services-hero-heading"
      className="relative overflow-hidden border-b border-grid-line bg-contact-ivory pb-8 pt-6 font-manrope text-contact-charcoal md:pb-10 md:pt-8 lg:pb-12 lg:pt-10"
    >
      {/* Fine Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Upper Editorial Catalogue Header + Outlined Numeral 18 */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: PRECISION_EASE }}
              className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal"
            >
              {SERVICES_HERO_DATA.eyebrow}
            </motion.p>

            <h1
              id="services-hero-heading"
              className="mt-4 font-editorial text-4xl font-semibold leading-[0.95] tracking-tight text-contact-charcoal sm:text-6xl lg:text-[4.65rem]"
            >
              {SERVICES_HERO_DATA.headline}
            </h1>

            <p className="mt-2 font-editorial text-2xl italic text-contact-royal sm:text-3xl">
              {SERVICES_HERO_DATA.supportingStatement}
            </p>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-contact-charcoal/80 sm:text-base">
              {SERVICES_HERO_DATA.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={SERVICES_HERO_DATA.primaryCta.href}
                onClick={scrollToDirectory}
                className="inline-flex items-center gap-2.5 bg-contact-royal px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-contact-plum"
              >
                <span>{SERVICES_HERO_DATA.primaryCta.label}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                to={SERVICES_HERO_DATA.secondaryCta.to}
                className="inline-flex items-center gap-2 border border-contact-charcoal/25 bg-white px-6 py-3.5 text-sm font-semibold text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
              >
                <span>{SERVICES_HERO_DATA.secondaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Oversized Outlined 18 & Catalogue Annotation */}
          <div className="hidden flex-col items-end justify-between lg:col-span-4 lg:flex">
            <span className="font-mono text-[10px] uppercase tracking-telemetry text-contact-charcoal/60">
              SERVICE CATALOGUE · INDEX 01–18
            </span>
            <div
              aria-hidden="true"
              className="mt-4 select-none font-editorial text-[11.5rem] font-bold leading-[0.78] text-transparent"
              style={{ WebkitTextStroke: '1.5px #652879' }}
            >
              18
            </div>
            <span className="mt-3 font-mono text-[11px] uppercase tracking-wider text-contact-royal">
              RENOVATION · FINISHING · MEP · ROOFING
            </span>
          </div>
        </div>

        {/* Lower Wide Architectural Photo Integrated with 3 Cropped Inset Panels */}
        <div className="relative mt-10 sm:mt-12">
          <div className="relative h-[260px] w-full overflow-hidden bg-contact-plum shadow-architectural sm:h-[360px] lg:h-[420px]">
            <motion.div
              style={prefersReduced ? undefined : { y: imageY }}
              className="-mt-[3%] h-[108%] w-full"
            >
              <Picture
                srcBase={SERVICES_HERO_DATA.mainImage.imageBase}
                alt={SERVICES_HERO_DATA.mainImage.alt}
                priority
                sizes="(min-width: 1280px) 1216px, 96vw"
                className="h-full w-full"
              />
            </motion.div>

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-contact-plum/80 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Three Integrated Cropped Photographic Panels */}
          <div className="relative z-10 mx-auto -mt-12 grid max-w-5xl grid-cols-3 gap-2 px-2 sm:-mt-16 sm:gap-4 sm:px-6">
            {SERVICES_HERO_DATA.insetPanels.map((panel, idx) => (
              <motion.figure
                key={panel.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + idx * 0.1, ease: PRECISION_EASE }}
                className="border-4 border-contact-ivory bg-white shadow-architectural"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-contact-charcoal">
                  <Picture
                    srcBase={panel.imageBase}
                    alt={panel.alt}
                    priority
                    sizes="(min-width: 1024px) 300px, 30vw"
                    className="h-full w-full"
                  />
                </div>
                <figcaption className="px-2.5 py-2 font-mono text-[9px] uppercase tracking-wider text-contact-charcoal sm:px-3.5 sm:text-[10px]">
                  {panel.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
