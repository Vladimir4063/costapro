import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#0F4C5C] via-[#003441] to-[#191C1D] flex flex-col items-center justify-center p-6 text-center select-none"
      >
        <Building2 className="w-8 h-8 text-[#9ACEE1] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-mono text-xs tracking-wider uppercase text-[#F0F1F2]">
          {fallbackLabel || 'CostaPro · Pinamar'}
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
