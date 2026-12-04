import { Award } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { SectionReveal } from '../MotionPrimitives';

export function StandardsStripSection() {
  return (
    <section
      aria-label="Engineering Certifications and Standards"
      className="border-b border-grid-line bg-surface-muted py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-telemetry text-ink">
              Certified Quality, Safety &amp; Authority Approvals
            </span>
          </div>

          <ul className="flex flex-wrap gap-2.5">
            {SITE_CONFIG.certifications.map((cert) => (
              <li
                key={cert}
                className="border border-ink/15 bg-surface px-3.5 py-2 font-mono text-xs font-medium tracking-wider text-ink"
              >
                {cert}
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>
    </section>
  );
}
