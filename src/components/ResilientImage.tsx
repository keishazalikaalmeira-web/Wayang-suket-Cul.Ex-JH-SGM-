import { useState } from 'react';
import { Sprout } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle = 'Archival Exhibition Plate',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} w-full rounded-xl bg-gradient-to-br from-[#EBE6DF] via-[#E4DDD2] to-[#D6CEBE] border border-[#D6CEBE] flex flex-col items-center justify-center p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-8 h-8 text-[#14532D] mb-2 opacity-80" strokeWidth={1.5} />
        <p className="font-serif text-sm font-medium text-[#1C1917]">{fallbackTitle}</p>
        <p className="text-xs text-[#57534E] mt-1 max-w-xs">{alt}</p>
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
