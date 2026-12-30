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

export function OptimizedImage({
  imageKey,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px',
}: OptimizedImageProps) {
  const asset = IMAGE_ASSETS[imageKey];
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt || `${asset.label} placeholder`}
        className={`flex flex-col items-center justify-center gap-2 border border-[#E8DDD0] bg-[#FFF5E9] p-4 text-center text-[#5C514B] ${asset.aspectClass} ${className}`}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#B7472A]" aria-hidden="true" />
        <span className="text-xs font-medium text-[#29211D]">
          {asset.label}
        </span>
      </div>
    );
  }

  const webpSrcSet =
    asset.webp480 && asset.webp800
      ? `${asset.webp480} 480w, ${asset.webp800} 800w, ${asset.webpSrc} ${asset.width}w`
      : asset.webpSrc;

  return (
    <picture className={`block overflow-hidden bg-[#FFF5E9] ${asset.aspectClass} ${className}`}>
      <source srcSet={webpSrcSet} type="image/webp" sizes={sizes} />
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
