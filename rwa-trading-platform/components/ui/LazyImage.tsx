'use client';
import React, { useState } from 'react';

interface LazyImageProps {
  src: string; alt: string; width: number; height: number;
  className?: string; style?: React.CSSProperties; fallback?: React.ReactNode;
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src, alt, width, height, className = '', style, fallback,
}) => {
  const [loaded,  setLoaded]  = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) return <>{fallback ?? null}</>;
  return (
    <div style={{ width, height, position:'relative', flexShrink:0 }}>
      {!loaded && (
        <div className="shimmer" style={{
          position:'absolute', inset:0,
          borderRadius:'50%', width, height,
        }} aria-hidden />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src} alt={alt} width={width} height={height}
        className={className}
        style={{ ...style, opacity: loaded ? 1 : 0, transition:'opacity 250ms ease', position:'absolute', inset:0 }}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        loading="lazy" decoding="async"
      />
    </div>
  );
};
export default LazyImage;
