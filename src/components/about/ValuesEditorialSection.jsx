import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { VALUES_DATA } from '../../data/aboutData';
import { PRECISION_EASE, SectionReveal } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

const WORD_LAYOUT_CLASSES = [
  'text-5xl sm:text-7xl lg:text-[6.25rem] lg:ml-0',
  'text-4xl sm:text-6xl lg:text-[5.5rem] lg:ml-[18%]',
  'text-5xl sm:text-7xl lg:text-[6.5rem] lg:ml-[6%]',
  'text-4xl sm:text-6xl lg:text-[5.25rem] lg:ml-[24%]',
  'text-5xl sm:text-7xl lg:text-[6rem] lg:ml-[10%]',
];

export function ValuesEditorialSection() {
  const [activeId, setActiveId] = useState(VALUES_DATA.items[0].id);
  const prefersReduced = useReducedMotion();
  const activeValue =
    VALUES_DATA.items.find((item) => item.id === activeId) || VALUES_DATA.items[0];

  return (
    <section
      aria-labelledby="values-heading"
      className="border-b border-grid-line bg-canvas pb-10 pt-8 lg:pb-12 lg:pt-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionReveal>
            <span className="font-mono text-xs uppercase tracking-telemetry text-royal">
              {VALUES_DATA.label}
            </span>
            <h2
              id="values-heading"
              className="mt-3 font-display text-3xl font-bold tracking-architectural text-ink sm:text-4xl"
            >
              {VALUES_DATA.heading}
            </h2>
          </SectionReveal>
          <p className="font-mono text-xs text-ink-muted">{VALUES_DATA.instruction}</p>
        </div>

        {/* Typographic Exhibition Composition */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-2 lg:col-span-8">
            {VALUES_DATA.items.map((item, idx) => {
              const isSelected = item.id === activeId;
              const isOutlined = item.style === 'outlined';
              const isRoyal = item.style === 'royal';

              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isSelected}
                    className={cn(
                      'block text-left font-display font-bold leading-[0.98] tracking-architectural transition-all duration-300 focus-visible:outline-none',
                      WORD_LAYOUT_CLASSES[idx],
                      isOutlined && !isSelected
                        ? 'text-transparent'
                        : isRoyal || isSelected
                          ? 'text-royal'
                          : 'text-ink'
                    )}
                    style={
                      isOutlined && !isSelected
                        ? { WebkitTextStroke: '1.5px #121518' }
                        : undefined
                    }
                  >
                    <span className="inline-flex items-baseline gap-4">
                      <span>{item.word}</span>
                      {isSelected && (
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full bg-royal"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Exhibition Definition Plaque */}
          <div className="border-t-2 border-royal pt-6 lg:col-span-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeValue.id}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: PRECISION_EASE }}
              >
                <p className="font-mono text-xs uppercase tracking-telemetry text-royal">
                  {activeValue.word.replace('.', '')}
                </p>
                <p className="mt-3 font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                  {activeValue.definition}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
