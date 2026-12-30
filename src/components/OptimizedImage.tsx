import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import type { ImageKey } from '../data/menu';
import { IMAGE_ASSETS } from '../lib/images';

interface OptimizedImageProps {
  imageKey: ImageKey;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

/**
 * Displays a WebP image with JPEG fallback, explicit dimensions to prevent CLS,
 * eager/high-priority loading for the hero image, lazy loading below the fold,
 * and an honest visual fallback state if an asset fails to load.
 */
export function OptimizedImage({
  imageKey,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
}: OptimizedImageProps) {
  const asset = IMAGE_ASSETS[imageKey];
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || `${asset.label} placeholder`}
        className={`flex flex-col items-center justify-center gap-2 bg-[#FFF5E9] text-[#5C514B] border border-[#E8DDD0] p-4 text-center ${asset.aspectClass} ${className}`}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#B7472A]" aria-hidden="true" />
        <span className="text-xs font-medium text-[#29211D]">
          {asset.label}
        </span>
        <span className="text-[11px] text-[#5C514B]">
          Photo unavailable — replace in public/images/
        </span>
      </div>
    );
  }

  return (
    <picture className={`block overflow-hidden bg-[#FFF5E9] ${asset.aspectClass} ${className}`}>
      <source srcSet={asset.webpSrc} type="image/webp" sizes={sizes} />
      <img
        src={asset.fallbackSrc}
        alt={alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </picture>
  );
}
