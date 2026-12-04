import { cn } from '../utils/cn';

/**
 * Renders optimized local AVIF and WebP architectural photography
 * with explicit dimensions to eliminate Cumulative Layout Shift (CLS).
 */
export function Picture({
  srcBase,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  width = 1600,
  height = 1067,
  sizes = '100vw',
}) {
  return (
    <picture className={cn('block overflow-hidden', className)}>
      <source
        srcSet={`${srcBase}-800.avif 800w, ${srcBase}.avif 1600w`}
        sizes={sizes}
        type="image/avif"
      />
      <source
        srcSet={`${srcBase}-800.webp 800w, ${srcBase}.webp 1600w`}
        sizes={sizes}
        type="image/webp"
      />
      <img
        src={`${srcBase}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : 'auto'}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </picture>
  );
}
