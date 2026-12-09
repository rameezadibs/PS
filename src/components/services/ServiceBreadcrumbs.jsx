import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export function ServiceBreadcrumbs({ service, dark = false }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3 md:mb-4">
      <ol
        className={cn(
          'flex flex-wrap items-center gap-1.5 font-manrope text-xs',
          dark ? 'text-contact-lilac/80' : 'text-ink-muted'
        )}
      >
        <li>
          <Link
            to="/"
            className={cn(
              'transition-colors focus-visible:outline-none focus-visible:underline',
              dark ? 'hover:text-white' : 'hover:text-contact-royal'
            )}
          >
            Home
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        </li>
        <li>
          <Link
            to="/services"
            className={cn(
              'transition-colors focus-visible:outline-none focus-visible:underline',
              dark ? 'hover:text-white' : 'hover:text-contact-royal'
            )}
          >
            Services
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        </li>
        <li>
          <Link
            to={`/services#${service.category}`}
            className={cn(
              'transition-colors focus-visible:outline-none focus-visible:underline',
              dark ? 'hover:text-white' : 'hover:text-contact-royal'
            )}
          >
            {service.categoryLabel}
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
        </li>
        <li
          aria-current="page"
          className={cn(
            'font-semibold',
            dark ? 'text-white' : 'text-contact-charcoal'
          )}
        >
          {service.name}
        </li>
      </ol>
    </nav>
  );
}
