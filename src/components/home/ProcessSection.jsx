import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FileCheck2 } from 'lucide-react';
import { PROCESS_DATA } from '../../data/homeData';
import { PRECISION_EASE, SectionHeader, SectionReveal } from '../MotionPrimitives';

export function ProcessSection() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      ref={containerRef}
      aria-labelledby="process-heading"
      className="relative border-b border-grid-line-dark bg-obsidian bg-architectural-grid-dark pb-14 pt-10 text-canvas lg:pb-16 lg:pt-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <SectionHeader
            indexLabel={PROCESS_DATA.sectionIndex}
            heading={PROCESS_DATA.heading}
            subtitle={PROCESS_DATA.subtitle}
            dark
          />
        </SectionReveal>

        <div className="relative mt-14">
          {/* Scroll-driven vertical engineering datum line (desktop) */}
          <div
            className="absolute bottom-0 left-6 top-0 hidden w-px bg-grid-line-dark lg:block"
            aria-hidden="true"
          >
            {!prefersReduced && (
              <motion.div
                style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
                className="h-full w-full bg-contact-lilac"
              />
            )}
          </div>

          <div className="space-y-6 lg:pl-16">
            {PROCESS_DATA.stages.map((stage, idx) => (
              <motion.article
                key={stage.step}
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: PRECISION_EASE }}
                className="relative grid gap-6 border border-grid-line-dark bg-obsidian-elevated p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                {/* Node anchor on vertical timeline */}
                <span
                  className="absolute -left-[46px] top-9 hidden h-3 w-3 border-2 border-contact-lilac bg-obsidian lg:block"
                  aria-hidden="true"
                />

                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl font-bold text-contact-lilac">
                      {stage.step}
                    </span>
                    <span className="border border-grid-line-dark px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-telemetry text-brass">
                      {stage.code}
                    </span>
                  </div>
                  <h3
                    id={idx === 0 ? 'process-heading' : undefined}
                    className="mt-3 font-display text-xl font-bold text-canvas sm:text-2xl"
                  >
                    {stage.title}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-canvas/80 sm:text-base">
                    {stage.description}
                  </p>
                </div>

                <div className="border-t border-grid-line-dark pt-4 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-telemetry text-brass">
                    <FileCheck2 className="h-3.5 w-3.5 text-contact-lilac" aria-hidden="true" />
                    <span>What You Receive</span>
                  </div>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-canvas">
                    {stage.artifact}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
