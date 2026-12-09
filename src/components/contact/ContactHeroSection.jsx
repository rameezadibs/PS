import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { CONTACT_HERO_DATA } from '../../data/contactData';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';

export function ContactHeroSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const doorwayParallax = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  const handleScrollToEnquiry = (e) => {
    e.preventDefault();
    const target = document.querySelector(CONTACT_HERO_DATA.ctaTarget);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="contact-hero-heading"
      className="relative overflow-hidden border-b border-grid-line bg-contact-ivory pb-12 pt-8 font-manrope text-contact-charcoal sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
    >
      {/* Subtle PS-inspired purple architectural geometric outline */}
      <svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 opacity-[0.08] lg:left-6 lg:h-96 lg:w-96"
      >
        <path
          d="M 40 380 V 40 H 210 C 295 40 355 98 355 178 C 355 258 295 316 210 316 H 115 V 380"
          fill="none"
          stroke="#652879"
          strokeWidth="2.5"
        />
        <rect x="260" y="330" width="95" height="50" fill="none" stroke="#652879" strokeWidth="2" />
      </svg>

      {/* Fine animated architectural drafting line */}
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: PRECISION_EASE }}
        style={{ transformOrigin: 'left center' }}
        className="pointer-events-none absolute inset-x-0 top-12 hidden h-px bg-contact-royal/15 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Typography Extending Across Architectural Composition */}
          <div className="relative z-10 lg:col-span-7 lg:-mr-12">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: PRECISION_EASE }}
              className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal"
            >
              {CONTACT_HERO_DATA.eyebrow}
            </motion.p>

            <h1
              id="contact-hero-heading"
              className="mt-4 font-editorial text-[3.1rem] font-semibold leading-[0.94] tracking-tight text-contact-charcoal sm:text-6xl lg:text-[5.25rem]"
            >
              <span className="block">{CONTACT_HERO_DATA.headingLine1}</span>
              <span className="mt-1 block italic text-contact-royal">
                {CONTACT_HERO_DATA.headingLine2}
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease: PRECISION_EASE }}
              className="mt-6 max-w-xl text-base leading-relaxed text-contact-charcoal/80 sm:text-lg"
            >
              {CONTACT_HERO_DATA.description}
            </motion.p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href={CONTACT_HERO_DATA.ctaTarget}
                onClick={handleScrollToEnquiry}
                className="group inline-flex items-center gap-3 bg-contact-royal px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-contact-plum"
              >
                <span>{CONTACT_HERO_DATA.ctaLabel}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <span className="hidden font-mono text-[10px] uppercase tracking-telemetry text-contact-charcoal/55 sm:inline-block">
                {CONTACT_HERO_DATA.annotation}
              </span>
            </div>
          </div>

          {/* Off-Center Arch-Shaped Architectural Doorway Photograph */}
          <div className="lg:col-span-5 lg:pl-4">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
              {/* Thin Architectural Drafting Frame Behind Arch */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 bottom-3 left-3 border border-contact-royal/30 rounded-t-[999px]"
              />

              <motion.figure
                initial={prefersReduced ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 0.85, ease: PRECISION_EASE }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] bg-contact-plum shadow-architectural"
              >
                <motion.div
                  style={prefersReduced ? undefined : { y: doorwayParallax }}
                  className="-mt-[4%] h-[110%] w-full"
                >
                  <Picture
                    srcBase={CONTACT_HERO_DATA.doorwayImage.imageBase}
                    alt={CONTACT_HERO_DATA.doorwayImage.alt}
                    priority
                    sizes="(min-width: 1024px) 38vw, 92vw"
                    className="h-full w-full"
                  />
                </motion.div>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
