import { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0C1E21] via-[#122D31] to-[#1E8A8A]/40 text-white ${className}`}
      >
        <svg
          className="absolute inset-0 h-full w-full opacity-15"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 75H400M0 150H400M0 225H400" stroke="currentColor" strokeWidth="1" />
          <path d="M100 0V300M200 0V300M300 0V300" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="150" r="68" stroke="#1E8A8A" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10 px-6 text-center">
          <span className="block text-xs font-medium tracking-wide text-[#D8E5E5]">
            Bexon Advisory
          </span>
          {fallbackTitle && (
            <span className="mt-1 block font-semibold text-white text-sm">
              {fallbackTitle}
            </span>
          )}
        </div>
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
      loading="lazy"
    />
  );
}
