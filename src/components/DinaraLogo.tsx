import { useState } from 'react';
import { DINARA_LOGO_URL } from '../data/dinaraData';

interface DinaraLogoProps {
  inverted?: boolean;
  sizeClass?: string;
}

export function DinaraLogo({
  inverted = false,
  sizeClass = 'h-9 w-auto',
}: DinaraLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg px-2 py-1 ${
          inverted
            ? 'bg-secondary text-on-secondary'
            : 'bg-primary-container text-on-primary'
        }`}
        aria-hidden="true"
      >
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 4h7a7 7 0 0 1 0 14H5V4z" />
          <path d="M9 9h3a2.5 2.5 0 0 1 0 5H9V9z" />
        </svg>
      </span>
    );
  }

  return (
    <img
      src={DINARA_LOGO_URL}
      alt="Dinara Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${sizeClass} object-contain ${
        inverted ? 'brightness-0 invert' : ''
      }`}
    />
  );
}
