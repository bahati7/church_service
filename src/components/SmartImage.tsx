import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Jehovah Nissi Church'}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#92400E] p-6 text-center text-white ${className}`}
      >
        <Sparkles className="mb-2 h-7 w-7 text-amber-300/90" />
        <span className="max-w-[200px] text-xs font-medium tracking-wide text-white/85">
          {fallbackLabel || alt || 'Jehovah Nissi Church'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
