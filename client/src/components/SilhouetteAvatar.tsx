import React from 'react';

export type SilhouetteVariant = 'scholar' | 'researcher' | 'engineer' | 'mentor' | 'student' | 'parent';

interface SilhouetteAvatarProps {
  variant?: SilhouetteVariant;
  size?: number | string;
  className?: string;
  accentColor?: string;
  showBadge?: boolean;
}

export const SilhouetteAvatar: React.FC<SilhouetteAvatarProps> = ({
  variant = 'scholar',
  size = 180,
  className = '',
  accentColor = '#08734d',
  showBadge
}) => {
  // Unique gradient IDs based on variant to avoid SVG collision
  const gradId = `avatar-grad-${variant}`;
  const auraId = `avatar-aura-${variant}`;
  const rimId = `avatar-rim-${variant}`;

  return (
    <div 
      className={`silhouette-avatar-container ${className}`}
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '24px',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #072a20 0%, #0c3e30 50%, #073f30 100%)',
        boxShadow: '0 12px 28px -6px rgba(7, 63, 48, 0.35), inset 0 1px 1px rgba(255, 255, 255, 0.2)'
      }}
    >
      <svg
        viewBox="0 0 200 200"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        <defs>
          {/* Subtle Ambient Radial Glow */}
          <radialGradient id={auraId} cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#25a274" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#08734d" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#072a20" stopOpacity="0" />
          </radialGradient>

          {/* Silhouette Base Gradient */}
          <linearGradient id={gradId} x1="50%" y1="20%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="65%" stopColor="#d1e3d9" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#8cb8a1" stopOpacity="0.75" />
          </linearGradient>

          {/* Rim light accent */}
          <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4eedb2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Background Aura */}
        <circle cx="100" cy="100" r="100" fill={`url(#${auraId})`} />

        {/* Ambient Grid or Rings */}
        <circle cx="100" cy="85" r="52" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="100" cy="85" r="70" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

        {/* SILHOUETTES BASED ON VARIANT */}
        {variant === 'scholar' && (
          <g transform="translate(0, 5)">
            {/* Academic Cap / Scholar Silhouette */}
            <path
              d="M100 32 L58 48 L100 64 L142 48 Z"
              fill={`url(#${rimId})`}
              opacity="0.9"
            />
            <path
              d="M80 57 L80 72 C80 82 120 82 120 72 L120 57"
              fill="none"
              stroke="#4eedb2"
              strokeWidth="2.5"
            />
            <path d="M136 50 L144 76" stroke="#f9c640" strokeWidth="2" strokeLinecap="round" />
            <circle cx="144" cy="78" r="2.5" fill="#f9c640" />

            {/* Head */}
            <circle cx="100" cy="82" r="24" fill={`url(#${gradId})`} />

            {/* Glasses / Academic Detail */}
            <rect x="88" y="76" width="10" height="7" rx="2" fill="none" stroke="#073f30" strokeWidth="1.5" />
            <rect x="102" y="76" width="10" height="7" rx="2" fill="none" stroke="#073f30" strokeWidth="1.5" />
            <line x1="98" y1="80" x2="102" y2="80" stroke="#073f30" strokeWidth="1.5" />

            {/* Shoulders & Suit */}
            <path
              d="M50 165 C50 125 72 118 100 118 C128 118 150 125 150 165 Z"
              fill={`url(#${gradId})`}
            />
            {/* Lapels & Tie */}
            <path d="M100 120 L94 148 L100 160 L106 148 Z" fill="#073f30" />
            <path d="M86 118 L94 148 M114 118 L106 148" stroke="#073f30" strokeWidth="2" />
          </g>
        )}

        {variant === 'researcher' && (
          <g transform="translate(0, 10)">
            {/* Modern Female Scientist / Researcher Silhouette */}
            {/* Hair Outline */}
            <path
              d="M74 76 C74 54 84 46 100 46 C116 46 126 54 126 76 C126 92 122 104 118 110 C114 110 112 96 110 88 C90 88 88 110 82 110 C78 104 74 92 74 76 Z"
              fill={`url(#${rimId})`}
              opacity="0.85"
            />
            {/* Face */}
            <circle cx="100" cy="76" r="21" fill={`url(#${gradId})`} />
            {/* Neck */}
            <path d="M93 94 L107 94 L105 108 L95 108 Z" fill={`url(#${gradId})`} />
            {/* Collar & Coat */}
            <path
              d="M54 160 C54 124 75 112 100 112 C125 112 146 124 146 160 Z"
              fill={`url(#${gradId})`}
            />
            <path d="M100 114 L88 142 L100 160 L112 142 Z" fill="#0c3e30" />
            <circle cx="100" cy="144" r="2.5" fill="#4eedb2" />
          </g>
        )}

        {variant === 'engineer' && (
          <g transform="translate(0, 10)">
            {/* Robotics & Hardware Engineering Silhouette */}
            {/* Clean Head */}
            <circle cx="100" cy="74" r="23" fill={`url(#${gradId})`} />
            {/* Tech Node / Gear Crest */}
            <path
              d="M100 36 L104 42 L110 42 L106 47 L108 53 L100 50 L92 53 L94 47 L90 42 L96 42 Z"
              fill="#f9c640"
              opacity="0.9"
            />
            {/* Shoulders */}
            <path
              d="M52 160 C52 122 74 110 100 110 C126 110 148 122 148 160 Z"
              fill={`url(#${gradId})`}
            />
            {/* High-tech collar */}
            <path d="M85 112 L100 134 L115 112" stroke="#072a20" strokeWidth="3" fill="none" />
            <line x1="100" y1="134" x2="100" y2="160" stroke="#072a20" strokeWidth="2.5" />
          </g>
        )}

        {variant === 'mentor' && (
          <g transform="translate(0, 10)">
            {/* Innovation & Startup Mentor */}
            <circle cx="100" cy="75" r="23" fill={`url(#${gradId})`} />
            {/* Dynamic Halo Accent */}
            <path
              d="M75 52 Q100 38 125 52"
              stroke="#4eedb2"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M52 160 C52 122 74 112 100 112 C126 112 148 122 148 160 Z"
              fill={`url(#${gradId})`}
            />
            <path d="M90 112 L100 128 L110 112" stroke="#073f30" strokeWidth="2.5" fill="none" />
            <rect x="97" y="132" width="6" height="18" rx="2" fill="#4eedb2" />
          </g>
        )}

        {(variant === 'student' || variant === 'parent') && (
          <g transform="translate(0, 10)">
            {/* User / Student Silhouette */}
            <circle cx="100" cy="75" r="23" fill={`url(#${gradId})`} />
            <path
              d="M54 160 C54 124 75 114 100 114 C125 114 146 124 146 160 Z"
              fill={`url(#${gradId})`}
            />
            <path d="M88 114 L100 130 L112 114" stroke="#0c3e30" strokeWidth="2" fill="none" />
          </g>
        )}
      </svg>

      {/* Tiny Badge Pill at bottom of avatar - only for larger avatars */}
      {(showBadge ?? (typeof size === 'number' ? size >= 90 : true)) && (
        <div
          style={{
            position: 'absolute',
            bottom: '8px',
            padding: '2px 8px',
            borderRadius: '99px',
            background: 'rgba(7, 42, 32, 0.85)',
            backdropFilter: 'blur(4px)',
            border: '1px solid rgba(78, 237, 178, 0.4)',
            color: '#4eedb2',
            fontSize: '0.65rem',
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#4eedb2' }} />
          UTECH
        </div>
      )}
    </div>
  );
};
