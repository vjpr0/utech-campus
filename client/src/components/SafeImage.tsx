import React, { useState } from 'react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: 'code' | 'circuit' | 'gear' | 'ai' | 'security' | 'campus' | 'general';
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackType = 'general',
  style,
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  // If image fails to load, render modern SVG tech illustration banner
  if (hasError || !src) {
    return (
      <div
        className={`safe-img-fallback ${className}`}
        style={{
          width: '100%',
          height: '220px',
          background: 'linear-gradient(135deg, #073f30 0%, #0a4f3d 50%, #08734d 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          ...style
        }}
      >
        {/* Subtle grid background */}
        <svg
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#4eedb2" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#gridPattern)" />
        </svg>

        {/* Central Icon Illustration */}
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(78, 237, 178, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4eedb2',
            fontSize: '1.8rem',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
            zIndex: 1
          }}
        >
          {fallbackType === 'gear' && '⚙️'}
          {fallbackType === 'circuit' && '⚡'}
          {fallbackType === 'code' && '💻'}
          {fallbackType === 'ai' && '🤖'}
          {fallbackType === 'security' && '🛡️'}
          {fallbackType === 'campus' && '🏛️'}
          {fallbackType === 'general' && '🎓'}
        </div>

        <span
          style={{
            zIndex: 1,
            marginTop: '12px',
            color: '#d1e3d9',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            textAlign: 'center',
            padding: '0 16px'
          }}
        >
          {alt || 'UTECH CAMPUS'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      onError={() => setHasError(true)}
      loading="lazy"
      decoding="async"
      {...props}
    />
  );
};
