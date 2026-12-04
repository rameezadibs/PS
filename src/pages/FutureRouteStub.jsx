import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { MainLayout } from '../layouts/MainLayout';

/**
 * Architectural routing scaffold reserved for future multi-page expansion
 * (About Us, Services, Projects, Contact). Only `/` is developed in Phase 1.
 */
export function FutureRouteStub({ pageTitle }) {
  return (
    <MainLayout>
      <Helmet>
        <title>{`${pageTitle} | ${SITE_CONFIG.brandName}`}</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="bg-canvas bg-architectural-grid py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="border border-grid-line bg-surface p-8 sm:p-12">
            <span className="font-mono text-xs uppercase tracking-telemetry text-accent">
              Phase 2 Route Reserved
            </span>
            <h1 className="mt-3 font-display text-3xl font-bold text-ink sm:text-4xl">
              {pageTitle}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-secondary">
              This dedicated route is provisioned in the PS Technical Services architecture for Phase 2 expansion. All current overview specifications, disciplines, and tender tools are available on the main homepage.
            </p>
            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
