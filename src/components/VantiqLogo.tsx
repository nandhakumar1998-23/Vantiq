import React from 'react';

interface VantiqLogoProps {
  variant?: 'light' | 'dark';
  showSubtext?: boolean;
  className?: string;
}

export const VantiqLogo: React.FC<VantiqLogoProps> = ({
  variant = 'dark',
  showSubtext = false,
  className = '',
}) => {
  const wordColor = variant === 'light' ? '#FFFFFF' : '#0A1F44';
  const subColor = variant === 'light' ? '#CBD5E1' : '#475569';
  const qTailColor = '#00A8FF';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="vantiqBlueGrad" x1="8" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E0FF" />
            <stop offset="55%" stopColor="#00A8FF" />
            <stop offset="100%" stopColor="#0252C7" />
          </linearGradient>
          <linearGradient id="vantiqOrbitGrad" x1="6" y1="48" x2="58" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E5EAF2" />
            <stop offset="60%" stopColor="#00A8FF" />
            <stop offset="100%" stopColor="#00E0FF" />
          </linearGradient>
        </defs>
        <path
          d="M12 14L27.5 50H34.5L51 14H41.5L31.2 38.2L21.5 14H12Z"
          fill="url(#vantiqBlueGrad)"
        />
        <path
          d="M9.5 41.5C7.5 34.5 18 22.5 33.5 16.5C47 11.2 57.5 13 56.5 19.8C55.4 27 42.5 37.5 27.5 43.2C17.8 46.8 11.2 46.5 9.5 41.5Z"
          stroke="url(#vantiqOrbitGrad)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="53.5" cy="14.5" r="2.6" fill="#00E0FF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="inline-flex items-center tracking-[0.14em] font-display font-extrabold text-[19px]">
          <span style={{ color: wordColor }}>VANTI</span>
          <span style={{ color: qTailColor }}>Q</span>
        </span>
        {showSubtext && (
          <span
            className="text-[9px] font-display font-semibold tracking-[0.28em] mt-1"
            style={{ color: subColor }}
          >
            GLOBAL SOLUTIONS
          </span>
        )}
      </span>
    </span>
  );
};
