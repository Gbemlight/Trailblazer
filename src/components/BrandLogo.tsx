import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = true,
  compact = false,
}) => {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`flex items-center justify-center rounded-xl transition-transform duration-200 ${
          compact ? 'h-9 w-9' : 'h-10 w-10'
        } ${
          isLight
            ? 'bg-white/10 text-[#E5C992] ring-1 ring-white/15'
            : 'bg-[#14243A] text-[#C49B5D] shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={compact ? 'h-5 w-5' : 'h-5.5 w-5.5'}
          aria-hidden="true"
        >
          <path
            d="M4 25L12.5 11.5L17.5 18.5L22 12.5L28 25H4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 11.5L16 17"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="22.5" cy="7.5" r="2" fill="currentColor" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.04em] uppercase ${
            compact ? 'text-[13px]' : 'text-[14px]'
          } ${isLight ? 'text-white' : 'text-[#14243A]'}`}
        >
          The Trailblazers
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${
              isLight ? 'text-white/60' : 'text-[#647080]'
            }`}
          >
            Learn · Grow · Become
          </span>
        )}
      </div>
    </div>
  );
};
