import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_CLOSING_CTA } from '../../data/aboutData';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';

export function AboutClosingCtaSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="about-closing-heading"
      className="relative overflow-hidden bg-obsidian text-canvas"
    >
      {/* Full-Width Architectural Doorway Stage */}
      <div className="relative min-h-[480px] w-full sm:min-h-[540px] lg:min-h-[600px]">
        <Picture
          srcBase={ABOUT_CLOSING_CTA.doorwayImage.imageBase}
          alt={ABOUT_CLOSING_CTA.doorwayImage.alt}
          sizes="100vw"
          className="absolute inset-0 h-full w-full"
          imgClassName="opacity-50"
        />

        {/* Deep Charcoal Atmospheric Overlay */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-obsidian/30"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-center px-4 py-20 sm:min-h-[540px] sm:px-6 lg:min-h-[600px] lg:px-8">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: PRECISION_EASE }}
            className="max-w-2xl"
          >
            <h2
              id="about-closing-heading"
              className="font-display text-4xl font-bold leading-[0.98] tracking-architectural text-canvas sm:text-6xl"
            >
              <span className="block">{ABOUT_CLOSING_CTA.headingLine1}</span>
              <span className="block">{ABOUT_CLOSING_CTA.headingLine2}</span>
              <span className="mt-1 block font-normal italic text-brass">
                {ABOUT_CLOSING_CTA.headingLine3}
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-canvas/85 sm:text-lg">
              {ABOUT_CLOSING_CTA.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={ABOUT_CLOSING_CTA.primaryCta.to}
                className="inline-flex items-center gap-2.5 bg-canvas px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-royal hover:text-white"
              >
                <span>{ABOUT_CLOSING_CTA.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to={ABOUT_CLOSING_CTA.secondaryCta.to}
                className="inline-flex items-center gap-2.5 border border-canvas/30 px-6 py-4 text-sm font-semibold text-canvas transition-colors hover:border-canvas hover:bg-canvas/10"
              >
                <span>{ABOUT_CLOSING_CTA.secondaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
