import {useState} from 'react';
import {LOGO_DATA_URI} from '../assets/logoData';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({size = 'md'}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const imgDimension = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      {!imgFailed ? (
        <img
          src={LOGO_DATA_URI}
          alt="Harborway for Logistics Services"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgDimension} object-contain shrink-0 bg-[#0B1F3A]`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${imgDimension} inline-flex items-center justify-center bg-[#0B1F3A] border border-white/15 shrink-0`}
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
            <path d="M7 9H12V18H19V9H24V31H19V22H12V31H7V9Z" fill="#FFFFFF" />
            <path d="M25 9H30L32.5 22L35 9H38.5L34.2 31H29.8L27.5 18.5L25.2 31H20.8L25 9Z" fill="#9B1B30" />
          </svg>
        </span>
      )}
      <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
        Harborway Logistics
      </span>
    </span>
  );
}
