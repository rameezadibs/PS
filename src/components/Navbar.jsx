import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { PRIMARY_NAV } from '../data/navigation';
import { SERVICE_CATEGORIES, SERVICES_LIST } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../utils/cn';
import { PRECISION_EASE } from './MotionPrimitives';
import { ServicesMegaMenu } from './ServicesMegaMenu';

const HOME_SECTION_IDS = [];
const MOBILE_SERVICE_GROUPS = SERVICE_CATEGORIES.filter((cat) => cat.id !== 'all').map(
  (category) => ({
    ...category,
    items: SERVICES_LIST.filter((s) => s.category === category.id),
  })
);

export function Navbar({ onOpenBrief }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [mobileActiveCat, setMobileActiveCat] = useState(null);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const { progress, isScrolled } = useScrollProgress(24);
  const activeSection = useActiveSection(HOME_SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeRoute = location.pathname === '/';

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMegaMenu = () => {
    clearCloseTimer();
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    clearCloseTimer();
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!megaMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [megaMenuOpen]);

  useEffect(() => () => clearCloseTimer(), []);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    setMegaMenuOpen(false);
    if (item.isRoute) {
      navigate(item.href);
      return;
    }

    if (isHomeRoute && item.hash) {
      const target = document.querySelector(item.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(item.href);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled || megaMenuOpen
          ? 'border-b border-grid-line bg-surface'
          : 'border-b border-transparent bg-canvas/70 backdrop-blur-sm'
      )}
    >
      {/* Live horizontal calibration progress hairline */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-accent transition-[width] duration-75"
        style={{ width: `${Math.round(progress * 1000) / 10}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Architectural Brand Logo */}
        <Link
          to="/"
          className="group flex items-center focus-visible:outline-none"
          aria-label={`${SITE_CONFIG.brandName} — Return to homepage`}
        >
          <img
            src="/logo.png"
            alt={SITE_CONFIG.brandName}
            width="64"
            height="64"
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-95 sm:h-16"
          />
        </Link>

        {/* Desktop Precision Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {PRIMARY_NAV.map((item) => {
            const isServicesItem = item.id === 'services';
            const isActive = isServicesItem
              ? location.pathname === '/services' || location.pathname.startsWith('/services/')
              : item.isRoute
                ? location.pathname === item.href
                : isHomeRoute && activeSection === item.id;

            if (isServicesItem) {
              return (
                <div
                  key={item.id}
                  className="relative flex items-center"
                  onMouseEnter={openMegaMenu}
                  onMouseLeave={scheduleCloseMegaMenu}
                  onFocus={openMegaMenu}
                  onBlur={(e) => {
                    if (
                      headerRef.current &&
                      !headerRef.current.contains(e.relatedTarget)
                    ) {
                      scheduleCloseMegaMenu();
                    }
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setMegaMenuOpen((prev) => !prev)}
                    aria-expanded={megaMenuOpen}
                    aria-controls="services-mega-menu"
                    className={cn(
                      'group relative flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-contact-royal',
                      isActive || megaMenuOpen ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                    )}
                  >
                    <span className="font-mono text-[10px] text-accent opacity-80">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        megaMenuOpen ? 'rotate-180 text-contact-royal' : 'text-ink-secondary group-hover:text-contact-royal'
                      )}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        transition={{ duration: 0.3, ease: PRECISION_EASE }}
                        className="absolute inset-x-3.5 -bottom-0.5 h-[2px] bg-accent"
                      />
                    )}
                  </button>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                aria-current={item.isRoute && location.pathname === item.href ? 'page' : undefined}
                className={cn(
                  'group relative flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                )}
              >
                <span className="font-mono text-[10px] text-accent opacity-80">
                  {item.index}
                </span>
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ duration: 0.3, ease: PRECISION_EASE }}
                    className="absolute inset-x-3.5 -bottom-0.5 h-[2px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action & Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBrief}
            className="hidden items-center gap-2 bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-accent sm:inline-flex"
          >
            <span>Get a Quote</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-grid-line bg-surface text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: PRECISION_EASE }}
            className="overflow-hidden border-t border-grid-line bg-canvas lg:hidden"
          >
            <div className="mx-auto flex max-h-[calc(100vh-5rem)] max-w-7xl flex-col divide-y divide-grid-line overflow-y-auto px-4 py-4 sm:px-6">
              {PRIMARY_NAV.map((item) => {
                if (item.id === 'services') {
                  return (
                    <div key={item.id} className="py-1">
                      <button
                        type="button"
                        onClick={() => setMobileServicesExpanded((prev) => !prev)}
                        aria-expanded={mobileServicesExpanded}
                        className="flex w-full items-center justify-between py-2.5 text-left"
                      >
                        <span className="flex items-center gap-3 text-base font-medium text-ink">
                          <span className="font-mono text-xs text-accent">{item.index}</span>
                          <span>{item.label}</span>
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center border border-grid-line bg-surface text-ink-secondary">
                          <ChevronDown
                            className={cn(
                              'h-4 w-4 transition-transform duration-200',
                              mobileServicesExpanded && 'rotate-180 text-contact-royal'
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      {mobileServicesExpanded && (
                        <div className="mb-3 ml-5 space-y-2 border-l border-grid-line pl-3 pt-1">
                          {MOBILE_SERVICE_GROUPS.map((group) => {
                            const catOpen = mobileActiveCat === group.id;
                            return (
                              <div key={group.id} className="border-b border-grid-line/60 pb-2 last:border-b-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileActiveCat((prev) =>
                                      prev === group.id ? null : group.id
                                    )
                                  }
                                  aria-expanded={catOpen}
                                  className="flex w-full items-center justify-between py-1.5 text-left font-manrope text-xs font-bold uppercase tracking-wider text-contact-royal"
                                >
                                  <span>{group.label}</span>
                                  <ChevronDown
                                    className={cn(
                                      'h-3.5 w-3.5 transition-transform',
                                      catOpen && 'rotate-180'
                                    )}
                                    aria-hidden="true"
                                  />
                                </button>
                                {catOpen && (
                                  <ul className="mt-1 space-y-1 pl-1" role="list">
                                    {group.items.map((svc) => (
                                      <li key={svc.id}>
                                        <Link
                                          to={`/services/${svc.id}`}
                                          onClick={() => setMobileOpen(false)}
                                          className={cn(
                                            'flex items-center justify-between py-1 text-sm transition-colors',
                                            location.pathname === `/services/${svc.id}`
                                              ? 'font-semibold text-contact-royal'
                                              : 'text-ink-secondary hover:text-ink'
                                          )}
                                        >
                                          <span>{svc.name}</span>
                                          <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                          <Link
                            to="/services"
                            onClick={() => setMobileOpen(false)}
                            className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-wider text-contact-royal"
                          >
                            <span>Explore All 18 Services</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className="flex items-center justify-between py-3.5 text-base font-medium text-ink"
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-accent">{item.index}</span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-secondary" aria-hidden="true" />
                  </a>
                );
              })}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBrief();
                  }}
                  className="flex w-full items-center justify-center gap-2 bg-obsidian px-4 py-3 text-sm font-semibold uppercase tracking-wider text-canvas"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop Services Architectural Mega Menu */}
      <ServicesMegaMenu
        isOpen={megaMenuOpen}
        onClose={() => setMegaMenuOpen(false)}
        onMouseEnter={openMegaMenu}
        onMouseLeave={scheduleCloseMegaMenu}
      />
    </header>
  );
}
