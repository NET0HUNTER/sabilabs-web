import React from 'react';

type BrandLogoProps = {
  theme?: 'light' | 'dark';
  size?: 'nav' | 'footer';
  className?: string;
};

export function BrandLogo({ theme = 'light', size = 'nav', className = '' }: BrandLogoProps) {
  const isDark = theme === 'dark';
  const emerald = isDark ? '#22C57A' : '#1D8552';
  const height = size === 'nav' ? 36 : 26;

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none transition-colors duration-200 ${
        isDark ? 'text-white' : 'text-[#121715]'
      } ${className}`}
    >
      <svg
        width={height}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Architectural outer eye / lens frame */}
        <path
          d="M4 20C8.5 11.8 14 8 20 8C26 8 31.5 11.8 36 20C31.5 28.2 26 32 20 32C14 32 8.5 28.2 4 20Z"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinejoin="miter"
        />
        {/* Inner precision emerald diamond-node */}
        <rect
          x="14.5"
          y="14.5"
          width="11"
          height="11"
          transform="rotate(45 20 20)"
          fill={emerald}
        />
        {/* Crisp center core */}
        <circle cx="20" cy="20" r="2.6" fill={isDark ? '#0B0F0E' : '#FFFFFF'} />
      </svg>
      <span
        className="transition-colors duration-200"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: size === 'nav' ? '23px' : '18px',
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
        }}
      >
        Sabi<span style={{ color: emerald }}>Labs</span>
      </span>
    </span>
  );
}
