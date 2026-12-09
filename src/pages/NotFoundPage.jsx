import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { MainLayout } from '../layouts/MainLayout';
import { VERIFIED_CONTACT } from '../data/contactInfo';

export function NotFoundPage() {
  return (
    <MainLayout>
      <Helmet htmlAttributes={{ lang: 'en' }}>
        <title>Page Not Found | {VERIFIED_CONTACT.brandName}</title>
        <meta
          name="description"
          content="The requested page could not be found on PS Technical Services."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <section className="flex min-h-[70vh] items-center justify-center border-b border-grid-line bg-contact-ivory px-4 py-28 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-contact-royal">
            404 · Route Not Found
          </span>
          <h1 className="mt-4 font-editorial text-4xl font-semibold text-contact-charcoal sm:text-5xl">
            This Page Could Not Be Located
          </h1>
          <p className="mt-4 font-manrope text-base leading-relaxed text-ink-secondary">
            The service or page URL you entered may have moved or does not exist. Explore our 18 technical &amp; renovation disciplines or speak directly with our team.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-contact-royal px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum"
            >
              <span>Explore All 18 Services</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-2 border border-contact-charcoal/25 bg-surface px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
            >
              <span>Return Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-grid-line bg-surface px-6 py-3.5 font-manrope text-xs font-semibold uppercase tracking-wider text-ink-secondary transition-colors hover:text-contact-royal"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
