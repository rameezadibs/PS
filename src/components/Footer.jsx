import { Link } from 'react-router-dom';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/navigation';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="border-t border-grid-line bg-surface-muted text-ink">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Logo & Certifications */}
          <div className="lg:col-span-5">
            <div className="flex items-center">
              <img
                src="/logo.png"
                alt={SITE_CONFIG.brandName}
                width="96"
                height="96"
                className="h-20 w-auto object-contain sm:h-24"
              />
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-secondary">
              {SITE_CONFIG.tagline}. From air conditioning and electrical systems to complete interior fit-outs, we deliver reliable work on schedule across the UAE.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {SITE_CONFIG.certifications.map((cert) => (
                <span
                  key={cert}
                  className="border border-grid-line bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-secondary"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-xs uppercase tracking-telemetry text-accent">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-ink-secondary transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Engineering Desk Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-telemetry text-accent">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.location.addressLine}, {SITE_CONFIG.location.city},{' '}
                  {SITE_CONFIG.location.country}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} className="hover:text-ink">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-ink">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 font-mono text-[11px] text-ink-muted">{SITE_CONFIG.hours}</p>
          </div>
        </div>

        {/* Bottom Copyright & Datum Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-grid-line pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 border border-ink/20 bg-surface px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
