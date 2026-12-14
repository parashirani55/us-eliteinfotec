'use client';

/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import { Layers } from 'lucide-react';
import { FALLBACK_IMAGES } from '@/data/eliteData';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  isLogo?: boolean;
  darkSurface?: boolean;
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fill = false,
  width,
  height,
  priority = false,
  isLogo = false,
  darkSurface = false,
}: SafeImageProps) {
  const [stageBySrc, setStageBySrc] = useState<
    Record<string, 'primary' | 'fallback' | 'empty'>
  >({});

  const stage = stageBySrc[src] ?? 'primary';
  const fallbackSrc = FALLBACK_IMAGES[src];
  const activeSrc = stage === 'primary' ? src : fallbackSrc;

  if (isLogo && stage !== 'primary') {
    return (
      <span
        className={`inline-flex items-baseline gap-0.5 font-headline text-xl font-bold tracking-tight whitespace-nowrap select-none ${
          darkSurface ? 'text-light-on-primary' : 'text-light-primary'
        }`}
      >
        <span>Elite</span>
        <span className="text-light-secondary">Infotec</span>
      </span>
    );
  }

  if (stage === 'empty' || !activeSrc) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-primary-container to-light-primary text-light-on-primary p-4 text-center ${
          fill ? 'absolute inset-0' : 'w-full h-full'
        }`}
      >
        <Layers className="w-6 h-6 text-light-secondary-container" aria-hidden="true" />
        <span className="font-mono text-xs text-light-secondary-container line-clamp-2 max-w-[220px]">
          {alt}
        </span>
      </span>
    );
  }

  const handleError = () => {
    setStageBySrc((prev) => {
      const current = prev[src] ?? 'primary';
      if (current === 'primary' && fallbackSrc && !isLogo) {
        return { ...prev, [src]: 'fallback' };
      }
      return { ...prev, [src]: 'empty' };
    });
  };

  if (fill) {
    return (
      <img
        src={activeSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={handleError}
        className={`absolute inset-0 w-full h-full ${className}`}
      />
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
