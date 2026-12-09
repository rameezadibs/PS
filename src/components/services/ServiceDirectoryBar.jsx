import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import { PRECISION_EASE } from '../MotionPrimitives';
import { cn } from '../../utils/cn';

export function ServiceDirectoryBar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  matchingServices,
  onResetSearch,
}) {
  const isSearching = searchQuery.trim().length > 0;

  return (
    <section
      id="service-directory"
      aria-labelledby="directory-heading"
      className="font-manrope text-contact-charcoal"
    >
      {/* Directory Header & Search Bar */}
      <div className="border-b border-grid-line bg-white py-6 md:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
                SERVICE DIRECTORY
              </span>
              <h2
                id="directory-heading"
                className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-contact-charcoal sm:text-4xl"
              >
                Find the right solution for your space.
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-contact-charcoal/75 sm:text-base">
                Explore our complete range of renovation, finishing, technical and property maintenance services.
              </p>
            </div>

            {/* Compact Search Input */}
            <div className="relative w-full lg:w-80">
              <label htmlFor="service-search-input" className="sr-only">
                Find a service
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-contact-royal"
                aria-hidden="true"
              />
              <input
                id="service-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Find a service..."
                className="w-full border border-contact-charcoal/20 bg-contact-ivory py-3 pl-10 pr-10 text-sm text-contact-charcoal placeholder:text-contact-charcoal/50 focus:border-contact-royal focus:outline-none"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={onResetSearch}
                  aria-label="Clear service search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-contact-charcoal/60 hover:text-contact-royal"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Instant Search Results Panel */}
          {isSearching && (
            <div
              role="region"
              aria-live="polite"
              aria-label="Service search results"
              className="mt-8 border border-grid-line bg-contact-ivory p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-grid-line pb-3">
                <p className="font-mono text-xs uppercase tracking-wider text-contact-charcoal/75">
                  {matchingServices.length}{' '}
                  {matchingServices.length === 1 ? 'service' : 'services'} matching “
                  {searchQuery.trim()}”
                </p>
                <button
                  type="button"
                  onClick={onResetSearch}
                  className="font-mono text-xs uppercase tracking-wider text-contact-royal hover:underline"
                >
                  Reset Search
                </button>
              </div>

              {matchingServices.length === 0 ? (
                <div className="py-6 text-center">
                  <p className="font-editorial text-2xl font-semibold text-contact-charcoal">
                    No exact match found.
                  </p>
                  <p className="mt-2 text-sm text-contact-charcoal/75">
                    Try searching terms like “AC”, “Ceiling”, “Water leakage”, “Tiles”, or “Roof” — or discuss custom requirements with our team.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={onResetSearch}
                      className="border border-contact-charcoal/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-contact-charcoal"
                    >
                      View All 18 Services
                    </button>
                    <Link
                      to="/contact"
                      className="bg-contact-royal px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
                    >
                      Contact Our Team
                    </Link>
                  </div>
                </div>
              ) : (
                <ul className="mt-4 divide-y divide-grid-line">
                  {matchingServices.map((service) => (
                    <li
                      key={service.id}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-contact-royal">
                          {service.number} · {service.categoryLabel}
                        </span>
                        <p className="font-editorial text-xl font-semibold text-contact-charcoal">
                          {service.name}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          to={`/services/${service.id}`}
                          className="inline-flex items-center gap-1.5 bg-contact-royal px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-contact-plum"
                        >
                          <span>Explore Service</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/contact?service=${service.id}`}
                          className="inline-flex items-center border border-grid-line px-3.5 py-2 text-xs font-semibold text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal"
                        >
                          <span>Request a Quotation</span>
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Sticky Horizontal Category Navigation Bar */}
      <div className="sticky top-16 z-30 border-b border-grid-line bg-white lg:top-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Service Categories"
            className="flex items-center gap-6 overflow-x-auto whitespace-nowrap py-1 no-scrollbar"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={cn(
                    'relative shrink-0 py-3.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-contact-royal'
                      : 'text-contact-charcoal/70 hover:text-contact-charcoal'
                  )}
                >
                  <span>
                    {cat.label} — <span className="font-mono text-xs">{cat.count}</span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="services-category-underline"
                      transition={{ duration: 0.3, ease: PRECISION_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-contact-royal"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
