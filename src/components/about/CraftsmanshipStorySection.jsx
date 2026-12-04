import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { CRAFTSMANSHIP_CHAPTERS } from '../../data/aboutData';
import { Picture } from '../Picture';
import { PRECISION_EASE, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

function ChapterTrigger({ chapter, index, isActive, onActivate }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-40% 0px -45% 0px' });
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  return (
    <article
      ref={ref}
      className={cn(
        'border-l-2 py-8 pl-6 transition-colors duration-300 lg:py-24 lg:pl-8',
        isActive ? 'border-royal' : 'border-grid-line'
      )}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: PRECISION_EASE }}
      >
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'font-mono text-xs uppercase tracking-telemetry',
              isActive ? 'text-royal' : 'text-ink-muted'
            )}
          >
            {chapter.step} — {chapter.name}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
          {chapter.title}
        </h3>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-secondary">
          {chapter.description}
        </p>

        {/* Mobile inline photo so mobile storytelling flows naturally */}
        <div className="mt-6 aspect-[16/10] w-full overflow-hidden bg-obsidian lg:hidden">
          <Picture
            srcBase={chapter.imageBase}
            alt={chapter.alt}
            sizes="95vw"
            className="h-full w-full"
          />
        </div>
      </motion.div>
    </article>
  );
}

export function CraftsmanshipStorySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const chapters = CRAFTSMANSHIP_CHAPTERS.chapters;
  const activeChapter = chapters[activeIndex];

  return (
    <section
      aria-labelledby="craftsmanship-heading"
      className="border-b border-grid-line bg-surface pb-8 pt-8 lg:pb-10 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <span className="font-mono text-xs uppercase tracking-telemetry text-royal">
            {CRAFTSMANSHIP_CHAPTERS.label}
          </span>
          <h2
            id="craftsmanship-heading"
            className="mt-3 font-display text-3xl font-bold leading-[1.06] tracking-architectural text-ink sm:text-4xl lg:text-[2.85rem]"
          >
            {CRAFTSMANSHIP_CHAPTERS.heading}
          </h2>
        </SectionReveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Scrolling Chapters */}
          <div className="space-y-4 lg:col-span-5">
            {chapters.map((chapter, idx) => (
              <ChapterTrigger
                key={chapter.id}
                chapter={chapter}
                index={idx}
                isActive={idx === activeIndex}
                onActivate={setActiveIndex}
              />
            ))}
          </div>

          {/* Right Sticky Photographic Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-7 lg:block">
            <div className="relative overflow-hidden bg-obsidian shadow-architectural">
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChapter.id}
                    initial={
                      prefersReduced
                        ? false
                        : { clipPath: 'inset(0% 0% 0% 100%)', opacity: 0.7 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.55, ease: PRECISION_EASE }}
                    className="h-full w-full"
                  >
                    <Picture
                      srcBase={activeChapter.imageBase}
                      alt={activeChapter.alt}
                      sizes="55vw"
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-canvas">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-telemetry text-brass">
                      {activeChapter.step} · {activeChapter.name}
                    </p>
                    <p className="mt-1 text-sm text-canvas/85">{activeChapter.note}</p>
                  </div>

                  {/* Minimal Chapter Progress Indicator */}
                  <div className="flex items-center gap-2" aria-label="Chapter progress">
                    {chapters.map((ch, idx) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${ch.step}`}
                        className={cn(
                          'h-1.5 transition-all duration-300',
                          idx === activeIndex ? 'w-8 bg-royal' : 'w-2.5 bg-canvas/35'
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
