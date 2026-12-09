import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Expandable service scope list that keeps all scope items in the rendered HTML
 * for search engine crawlability while allowing smooth user toggle.
 */
export function ServiceScopeAccordion({
  scope,
  defaultOpen = false,
  dark = false,
  label = 'Typical Service Scope',
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={cn(
        'border-t pt-3',
        dark ? 'border-white/15' : 'border-contact-charcoal/15'
      )}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={cn(
          'flex w-full items-center justify-between gap-2 py-1 text-left font-mono text-[11px] uppercase tracking-wider transition-colors',
          dark
            ? 'text-contact-lilac hover:text-white'
            : 'text-contact-charcoal/70 hover:text-contact-royal'
        )}
      >
        <span>{label}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 shrink-0 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
          aria-hidden="true"
        />
      </button>

      <div
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-300',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <ul
            className={cn(
              'grid gap-x-6 gap-y-1.5 pb-2 pt-3 text-sm sm:grid-cols-2',
              dark ? 'text-contact-ivory/85' : 'text-contact-charcoal/80'
            )}
          >
            {scope.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  className={cn(
                    'mt-2 h-1 w-1 shrink-0 rounded-full',
                    dark ? 'bg-contact-lilac' : 'bg-contact-royal'
                  )}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
