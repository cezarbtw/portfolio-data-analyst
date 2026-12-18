import React from 'react';
import './LogoMark.css';

/** The three original strokes of Abraão Leopoldino's AL monogram. */
export default function LogoMark({ className = '', decorative = false }) {
  return (
    <svg
      className={`logo-mark ${className}`.trim()}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 44 36"
      width="38"
      height="30"
      fill="none"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'AL'}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <path
        className="logo-mark__stroke logo-mark__stroke--first"
        d="M5 29C10 23 15 13 18.5 7C19.5 5.3 20.5 5.8 20 8.5C19.2 13 17.5 22 17 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength="1"
      />
      <path
        className="logo-mark__stroke logo-mark__stroke--second"
        d="M8.5 20.5C13 19.2 17.5 18.5 21.5 18.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        pathLength="1"
      />
      <path
        className="logo-mark__stroke logo-mark__stroke--accent"
        d="M27.5 6.5C26 14 23.8 22 23 26.8C22.6 29.2 24.5 30 28 29C32.5 27.7 36.5 25.5 39.5 23.2"
        fill="none"
        stroke="var(--signal, #F3D88C)"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength="1"
      />
    </svg>
  );
}
