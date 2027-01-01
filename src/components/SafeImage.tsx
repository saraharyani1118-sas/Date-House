import { useEffect, useState, type ReactEventHandler } from 'react';
import { Package } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: ReactEventHandler<HTMLImageElement>;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  loading = 'lazy',
  onLoad,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F3E9] via-[#EFE7D8] to-[#E5D7BF] text-[#75452D] p-6 text-center"
        role="img"
        aria-label={alt}
      >
        <Package className="w-7 h-7 stroke-[1.25] text-[#C5A46D] mb-2" aria-hidden="true" />
        <span className="font-display text-base text-[#40291F] leading-snug max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      onLoad={onLoad}
      className={className}
    />
  );
}
