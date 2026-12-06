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
  className = 'w-full h-full object-cover block',
  fallbackLabel = 'NexLean Engineering Asset',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] blueprint-grid bg-light-surface-container-low flex flex-col items-center justify-center p-6 text-center gap-2"
      >
        <span className="material-symbols-outlined text-headline-lg text-light-primary/60" aria-hidden="true">
          architecture
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider">
          {fallbackLabel}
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
