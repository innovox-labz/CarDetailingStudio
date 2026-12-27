import { useState } from 'react';
import { Shield } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#17191E] border border-dashed border-[#6B7078] text-[#D6D8DC] p-6 text-center ${className}`}
      >
        <Shield className="w-7 h-7 mb-3 text-[#E5E7EB]" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-xs font-medium uppercase tracking-[0.1em] text-[#B4B7BE]">
          Photo Placeholder
        </p>
        <p className="mt-1.5 text-sm font-medium text-[#FFFFFF] max-w-xs">
          {fallbackTitle ?? 'Auto Alchemy Studio Visual'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
