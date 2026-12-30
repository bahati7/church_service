import React from 'react';

interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ inverted = false, compact = false }) => {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 ${
          inverted
            ? 'bg-amber-500/20 text-amber-400 ring-1 ring-amber-400/40'
            : 'bg-[#0F172A] text-amber-400 dark:bg-amber-500 dark:text-[#0F172A]'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Banner / Cross emblem symbolizing Jehovah Nissi */}
          <path
            d="M16 4v24"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M9 11.5h14"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M11 23l5-3.2 5 3.2"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`block text-[15px] font-bold tracking-tight sm:text-base ${
            inverted ? 'text-white' : 'text-[#0F172A] dark:text-white'
          }`}
        >
          Jehovah Nissi
        </span>
        {!compact && (
          <span
            className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] ${
              inverted ? 'text-amber-300/90' : 'text-[#C28840] dark:text-amber-400'
            }`}
          >
            Church · Nairobi
          </span>
        )}
      </div>
    </div>
  );
};
