import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/services';
import { Picture } from './Picture';
import { PRECISION_EASE } from './MotionPrimitives';
import { cn } from '../utils/cn';

const MEGA_MENU_CATEGORIES = SERVICE_CATEGORIES.filter((cat) => cat.id !== 'all').map(
  (category) => ({
    ...category,
    items: SERVICES_LIST.filter((service) => service.category === category.id),
  })
);

export function ServicesMegaMenu({ isOpen, onClose, onMouseEnter, onMouseLeave }) {
  const location = useLocation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="services-mega-menu"
          role="region"
          aria-label="Services Directory Mega Menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: PRECISION_EASE }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="fixed inset-x-0 top-16 z-40 hidden lg:top-20 lg:block"
        >
          {/* Invisible hover bridge so cursor never drops hover between navbar and dropdown */}
          <div className="h-2 w-full bg-transparent" aria-hidden="true" />

          <div className="border-y border-grid-line bg-surface shadow-[0_24px_60px_-15px_rgba(33,31,34,0.14)]">
            <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
              <div className="grid grid-cols-12 gap-8">
                {/* 4 Service Categories Grid */}
                <div className="col-span-9 grid grid-cols-4 divide-x divide-grid-line">
                  {MEGA_MENU_CATEGORIES.map((category, idx) => (
                    <div
                      key={category.id}
                      className={cn(
                        'flex flex-col justify-between',
                        idx === 0 ? 'pr-6' : idx === 3 ? 'pl-6' : 'px-6'
                      )}
                    >
                      <div>
                        <Link
                          to={`/services#${category.id}`}
                          onClick={onClose}
                          className="group mb-4 flex items-center justify-between border-b border-contact-royal/20 pb-2.5 text-left"
                        >
                          <span className="font-manrope text-[11px] font-bold uppercase tracking-[0.16em] text-contact-royal transition-colors group-hover:text-contact-plum">
                            {category.label}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-contact-royal/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-contact-royal"
                            aria-hidden="true"
                          />
                        </Link>

                        <ul className="space-y-1.5" role="list">
                          {category.items.map((service) => {
                            const href = `/services/${service.id}`;
                            const isServiceActive = location.pathname === href;
                            return (
                              <li key={service.id}>
                                <Link
                                  to={href}
                                  onClick={onClose}
                                  aria-current={isServiceActive ? 'page' : undefined}
                                  className={cn(
                                    'group flex items-center justify-between rounded-sm px-2 py-1.5 font-manrope text-[13px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-contact-royal',
                                    isServiceActive
                                      ? 'bg-contact-royal/10 font-semibold text-contact-royal'
                                      : 'text-ink-secondary hover:bg-contact-ivory hover:text-contact-plum'
                                  )}
                                >
                                  <span className="pr-2">{service.name}</span>
                                  <ArrowUpRight
                                    className={cn(
                                      'h-3 w-3 shrink-0 transition-all',
                                      isServiceActive
                                        ? 'text-contact-royal opacity-100'
                                        : 'text-contact-royal opacity-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100'
                                    )}
                                    aria-hidden="true"
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-grid-line pt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                        {category.items.length} Specialized Scope{category.items.length > 1 ? 's' : ''}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Featured Architectural Preview & Primary Actions */}
                <div className="col-span-3 flex flex-col justify-between border-l border-grid-line pl-7">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-grid-line bg-contact-ivory">
                      <Picture
                        srcBase="/images/hero-villa"
                        alt="Contemporary architectural renovation and precision interior execution across the UAE"
                        width={800}
                        height={500}
                        sizes="320px"
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-editorial text-xl font-medium leading-snug text-contact-charcoal">
                      18 Disciplines. Single-Point Delivery.
                    </p>
                    <p className="mt-1.5 font-manrope text-xs leading-relaxed text-ink-secondary">
                      Full villa &amp; commercial renovations, MEP maintenance, finishing, and waterproofing engineered across Dubai and the UAE.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 border-t border-grid-line pt-4">
                    <Link
                      to="/services"
                      onClick={onClose}
                      className="group flex items-center justify-between bg-contact-royal px-4 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-contact-plum focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contact-royal focus-visible:ring-offset-1"
                    >
                      <span>Explore All 18 Services</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>

                    <Link
                      to="/contact"
                      onClick={onClose}
                      className="group flex items-center justify-between border border-contact-charcoal/25 bg-contact-ivory px-4 py-2.5 font-manrope text-xs font-semibold uppercase tracking-wider text-contact-charcoal transition-colors hover:border-contact-royal hover:text-contact-royal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contact-royal focus-visible:ring-offset-1"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
