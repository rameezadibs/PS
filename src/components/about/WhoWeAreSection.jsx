import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { WHO_WE_ARE_DATA } from '../../data/aboutData';
import { Picture } from '../Picture';
import { PRECISION_EASE } from '../MotionPrimitives';

export function WhoWeAreSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const tallY = useTransform(scrollYProgress, [0, 1], ['3%', '-5%']);
  const detailY = useTransform(scrollYProgress, [0, 1], ['-3%', '6%']);

  const wordsLine1 = WHO_WE_ARE_DATA.headingLine1.split(' ');
  const wordsLine2 = WHO_WE_ARE_DATA.headingLine2.split(' ');

  return (
    <section
      id="who-we-are"
      ref={sectionRef}
      aria-labelledby="who-we-are-heading"
      className="relative overflow-hidden border-b border-grid-line bg-canvas pb-4 pt-8 lg:pb-6 lg:pt-10"
    >
      {/* Subtle Oversized Outline of the PS Monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-12 select-none font-display text-[15rem] font-bold leading-none text-transparent sm:text-[22rem] lg:left-6 lg:text-[28rem]"
        style={{ WebkitTextStroke: '1px rgba(18, 21, 24, 0.06)' }}
      >
        PS
      </div>

      {/* Fine Architectural Drafting Hairlines */}
      <motion.div
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: PRECISION_EASE }}
        style={{ transformOrigin: 'left center' }}
        className="pointer-events-none absolute left-0 right-0 top-24 hidden h-px bg-grid-line lg:block"
        aria-hidden="true"
      />
      <motion.div
        initial={prefersReduced ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, delay: 0.15, ease: PRECISION_EASE }}
        style={{ transformOrigin: 'top center' }}
        className="pointer-events-none absolute bottom-0 left-[54%] top-0 hidden w-px bg-grid-line lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Center-Left Editorial Statement & Narrative */}
          <div className="relative z-10 lg:col-span-7 lg:pr-10">
            <p className="font-mono text-[11px] uppercase tracking-telemetry text-royal">
              {WHO_WE_ARE_DATA.label}
            </p>

            <h2
              id="who-we-are-heading"
              className="mt-5 font-display text-3xl font-bold leading-[1.04] tracking-architectural text-ink sm:text-5xl lg:text-[3.5rem]"
            >
              <span className="block">
                {wordsLine1.map((word, idx) => (
                  <motion.span
                    key={`l1-${idx}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: PRECISION_EASE }}
                    className="mr-3 inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="mt-2 block font-medium text-royal">
                {wordsLine2.map((word, idx) => (
                  <motion.span
                    key={`l2-${idx}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.45,
                      delay: (wordsLine1.length + idx) * 0.055,
                      ease: PRECISION_EASE,
                    }}
                    className="mr-3 inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h2>

            <div className="mt-10 max-w-xl space-y-5">
              {WHO_WE_ARE_DATA.paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: 0.12 + idx * 0.1, ease: PRECISION_EASE }}
                  className={
                    idx === 0
                      ? 'text-base font-semibold leading-relaxed text-ink sm:text-lg'
                      : 'text-sm leading-relaxed text-ink-secondary sm:text-base'
                  }
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Layered Architectural Photography */}
          <div className="relative lg:col-span-5">
            <motion.figure
              style={prefersReduced ? undefined : { y: tallY }}
              className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian shadow-architectural lg:-ml-6 lg:w-[92%]"
            >
              <Picture
                srcBase={WHO_WE_ARE_DATA.tallImage.imageBase}
                alt={WHO_WE_ARE_DATA.tallImage.alt}
                sizes="(min-width: 1024px) 38vw, 95vw"
                className="h-full w-full"
              />
              <figcaption className="absolute bottom-3 left-3 bg-obsidian/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-canvas">
                {WHO_WE_ARE_DATA.tallImage.caption}
              </figcaption>
            </motion.figure>

            {/* Lower-Right Close-up Material Detail */}
            <motion.figure
              style={prefersReduced ? undefined : { y: detailY }}
              className="relative -mt-14 ml-auto w-[72%] border-[6px] border-canvas bg-surface shadow-architectural sm:w-[62%] lg:-mr-4"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-obsidian">
                <Picture
                  srcBase={WHO_WE_ARE_DATA.detailImage.imageBase}
                  alt={WHO_WE_ARE_DATA.detailImage.alt}
                  sizes="(min-width: 1024px) 26vw, 68vw"
                  className="h-full w-full"
                />
              </div>
              <figcaption className="bg-surface px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-ink-secondary">
                {WHO_WE_ARE_DATA.detailImage.caption}
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
