import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ProductImageProps {
  src?: string;
  alt: string;
  group?: string;
  category?: string;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  group,
  category,
  className = 'h-full w-full object-cover',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-petal-tint via-petal-soft to-petal-tint px-4 text-center text-pink-deep"
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-7 w-7 opacity-70" aria-hidden="true" />
        <span className="font-title text-sm font-semibold leading-snug text-pink-ink line-clamp-2">
          {alt}
        </span>
        {(group || category) && (
          <span className="text-xs text-pink-deep/80">
            {[group, category].filter(Boolean).join('・')}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
