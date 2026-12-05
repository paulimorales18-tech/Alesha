import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-xs bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high text-light-on-surface-variant p-gutter-md text-center"
      >
        <span className="material-symbols-outlined text-headline-lg text-light-primary/70" aria-hidden="true">
          diamond
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2 max-w-[18ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
