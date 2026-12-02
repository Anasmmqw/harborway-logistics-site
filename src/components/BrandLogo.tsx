import {useEffect, useState} from 'react';

interface BrandLogoProps {
  brandName: string;
  logoSrc: string;
  size?: 'sm' | 'md';
}

export function BrandLogo({brandName, logoSrc, size = 'md'}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  const imgDimension = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {!imgFailed && logoSrc ? (
        <img
          src={logoSrc}
          alt={brandName}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgDimension} object-contain shrink-0 bg-[var(--hw-primary)]`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${imgDimension} inline-flex items-center justify-center bg-[var(--hw-primary)] border border-white/15 shrink-0`}
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
            <path d="M7 9H12V18H19V9H24V31H19V22H12V31H7V9Z" fill="#FFFFFF" />
            <path
              d="M25 9H30L32.5 22L35 9H38.5L34.2 31H29.8L27.5 18.5L25.2 31H20.8L25 9Z"
              fill="var(--hw-accent)"
            />
          </svg>
        </span>
      )}
      <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
        {brandName}
      </span>
    </span>
  );
}
