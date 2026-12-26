import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../utils/cn';

export const PRECISION_EASE = [0.22, 1, 0.36, 1];

/**
 * Architectural block reveal anchored to viewport entry.
 */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 16,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.52, delay, ease: PRECISION_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Precision drafting hairline that draws across its axis on scroll entry.
 */
export function ArchitecturalRule({ dark = false, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, ease: PRECISION_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={cn(
        'h-px w-full',
        dark ? 'bg-grid-line-dark' : 'bg-grid-line',
        className
      )}
    />
  );
}

/**
 * Consistent section eyebrow with monospace index badge.
 */
export function SectionHeader({
  indexLabel,
  heading,
  subtitle,
  dark = false,
  className = '',
}) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <div className="mb-4 flex items-center gap-3">
        <span
          className={cn('inline-block h-2 w-2', dark ? 'bg-contact-lilac' : 'bg-accent')}
          aria-hidden="true"
        />
        <span
          className={cn(
            'font-mono text-xs uppercase tracking-telemetry',
            dark ? 'text-brass' : 'text-ink-secondary'
          )}
        >
          {indexLabel}
        </span>
      </div>
      <h2
        className={cn(
          'font-display text-3xl font-bold leading-[1.06] tracking-architectural sm:text-4xl lg:text-[2.85rem]',
          dark ? 'text-canvas' : 'text-ink'
        )}
      >
        {heading}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-base leading-relaxed sm:text-lg',
            dark ? 'text-canvas/75' : 'text-ink-secondary'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
