import React from 'react';

/**
 * Vector recreation of the FoxHouse Social brand mark & geometric wordmark
 * matched directly to the uploaded brand reference.
 */
export default function FoxHouseLogo({
  theme = 'light',
  showTagline = false,
  size = 'md',
  className = '',
}) {
  const isDarkBg = theme === 'dark';
  const houseColor = isDarkBg ? '#FFFFFF' : '#111111';
  const taglineColor = isDarkBg ? '#D4D2CE' : '#262626';
  const copperColor = '#A63D2B';

  const dimensions = {
    sm: { height: showTagline ? 42 : 30 },
    md: { height: showTagline ? 50 : 36 },
    lg: { height: showTagline ? 64 : 46 },
  }[size] || { height: 36 };

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="inline-flex items-center gap-2.5" style={{ height: showTagline ? dimensions.height * 0.72 : dimensions.height }}>
        {/* Minimalist line-art curled fox emblem */}
        <svg
          viewBox="0 0 80 82"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-auto shrink-0"
          aria-hidden="true"
        >
          {/* Left ear */}
          <path
            d="M17 28 C16 18, 22 10, 28 6 C32 11, 35 16, 36 22"
            stroke={copperColor}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 21 C24 16, 26 13, 28 11"
            stroke={copperColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Right ear */}
          <path
            d="M63 28 C64 18, 58 10, 52 6 C48 11, 45 16, 44 22"
            stroke={copperColor}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M56 21 C56 16, 54 13, 52 11"
            stroke={copperColor}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Forehead bridge */}
          <path
            d="M28 18 C36 16, 44 16, 52 18"
            stroke={copperColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Left & Right Fox Eyes */}
          <path
            d="M19 29 C26 26, 34 31, 38 39 C31 40, 22 36, 19 29 Z"
            stroke={copperColor}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M61 29 C54 26, 46 31, 42 39 C49 40, 58 36, 61 29 Z"
            stroke={copperColor}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Cheek & Jawline */}
          <path
            d="M15 34 C19 46, 32 51, 40 50 C48 51, 61 46, 65 34"
            stroke={copperColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Curled body & tail */}
          <path
            d="M66 35 C74 47, 72 64, 58 73 C44 80, 23 78, 12 64 C5 54, 6 41, 13 33"
            stroke={copperColor}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Inner curled tail & fur tips */}
          <path
            d="M12 42 L18 48 L14 55 L21 57 L20 64 C30 70, 48 69, 57 59"
            stroke={copperColor}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28 53 C35 58, 48 58, 56 50"
            stroke={copperColor}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>

        {/* Geometric FOXHOUSE Wordmark with signature curved F */}
        <svg
          viewBox="0 0 365 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[74%] w-auto"
          role="img"
          aria-label="FoxHouse Social"
        >
          {/* F - distinctive two-part geometric mark */}
          <path d="M2 5 H37 V13 H2 Z" fill={copperColor} />
          <path
            d="M2 39 V26 C2 20.5 6.5 16.5 12 16.5 H33 V24.5 H13.5 C11.5 24.5 10.5 25.6 10.5 27.5 V39 H2 Z"
            fill={copperColor}
          />
          {/* O */}
          <path
            d="M64 4 C76 4 85 11.5 85 22 C85 32.5 76 40 64 40 C52 40 43 32.5 43 22 C43 11.5 52 4 64 4 Z M64 12 C56.8 12 52 16.2 52 22 C52 27.8 56.8 32 64 32 C71.2 32 76 27.8 76 22 C76 16.2 71.2 12 64 12 Z"
            fill={copperColor}
          />
          {/* X */}
          <path
            d="M91 5 H101.5 L112 17.5 L122.5 5 H133 L117.5 22 L133.5 39 H123 L112 26.5 L101 39 H90.5 L106.5 22 L91 5 Z"
            fill={copperColor}
          />
          {/* H */}
          <path
            d="M141 5 H150 V18 H170 V5 H179 V39 H170 V26 H150 V39 H141 V5 Z"
            fill={houseColor}
          />
          {/* O */}
          <path
            d="M208 4 C220 4 229 11.5 229 22 C229 32.5 220 40 208 40 C196 40 187 32.5 187 22 C187 11.5 196 4 208 4 Z M208 12 C200.8 12 196 16.2 196 22 C196 27.8 200.8 32 208 32 C215.2 32 220 27.8 220 22 C220 16.2 215.2 12 208 12 Z"
            fill={houseColor}
          />
          {/* U */}
          <path
            d="M237 5 H246 V24 C246 29.2 249.5 32 255 32 C260.5 32 264 29.2 264 24 V5 H273 V24.5 C273 34.5 266 40 255 40 C244 40 237 34.5 237 24.5 V5 Z"
            fill={houseColor}
          />
          {/* S */}
          <path
            d="M282 29.5 L290.5 27.5 C291.8 30.8 294.8 32.5 299.5 32.5 C304.2 32.5 307 31 307 28.6 C307 26.2 304.6 25.2 298.5 24.2 C289.2 22.8 283.2 20.2 283.2 13.8 C283.2 7.6 289.2 4 298.2 4 C306.8 4 312.6 7.4 314.6 13.2 L306.4 15.4 C305.2 12.6 302.5 11.2 298.2 11.2 C294 11.2 291.8 12.5 291.8 14.3 C291.8 16.4 294 17.3 300 18.2 C309.5 19.6 315.8 22.2 315.8 28.8 C315.8 35.8 309.5 40 299.4 40 C290 40 283.8 36 282 29.5 Z"
            fill={houseColor}
          />
          {/* E */}
          <path
            d="M324 5 H358 V12.5 H333 V18.2 H355 V25.5 H333 V31.5 H358.5 V39 H324 V5 Z"
            fill={houseColor}
          />
        </svg>
      </div>

      {showTagline && (
        <p
          className="mt-1.5 text-[11px] sm:text-xs font-medium tracking-wide"
          style={{ color: taglineColor }}
        >
          We build your brand to{' '}
          <span className="font-semibold" style={{ color: copperColor }}>
            stand out
          </span>
        </p>
      )}
    </div>
  );
}
