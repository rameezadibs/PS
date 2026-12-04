import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PRIMARY_NAV } from '../data/navigation';
import { SITE_CONFIG } from '../data/siteConfig';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../utils/cn';
import { PRECISION_EASE } from './MotionPrimitives';

const HOME_SECTION_IDS = ['disciplines', 'process', 'cta'];

export function Navbar({ onOpenBrief }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { progress, isScrolled } = useScrollProgress(24);
  const activeSection = useActiveSection(HOME_SECTION_IDS);
  const location = useLocation();
  const navigate = useNavigate();

  const isAboutRoute = location.pathname === '/about';

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item.isRoute) {
      navigate(item.href);
      return;
    }

    if (location.pathname === '/' && item.hash) {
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
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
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
            const isActive = item.isRoute
              ? isAboutRoute
              : !isAboutRoute && activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                aria-current={item.isRoute && isAboutRoute ? 'page' : undefined}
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
            <div className="mx-auto flex max-w-7xl flex-col divide-y divide-grid-line px-4 py-4 sm:px-6">
              {PRIMARY_NAV.map((item) => (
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
              ))}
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
    </header>
  );
}
