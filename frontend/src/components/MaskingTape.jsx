export default function MaskingTape({ className = '', variant = 'tl' }) {
  return (
    <svg
      className={`masking-tape masking-tape--${variant} ${className}`.trim()}
      viewBox="0 0 96 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`tapeBody-${variant}`} x1="0" y1="0" x2="96" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5ECD7" stopOpacity="0.82" />
          <stop offset="32%" stopColor="#EFE3C6" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#F8F1E1" stopOpacity="0.84" />
          <stop offset="85%" stopColor="#E6D6B3" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#EFE4C9" stopOpacity="0.78" />
        </linearGradient>

        {/* Subtle crepe-paper vertical ridges */}
        <pattern id={`crepeLines-${variant}`} width="6" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <line x1="0" y1="0" x2="0" y2="34" stroke="rgba(166, 140, 96, 0.16)" strokeWidth="1" />
          <line x1="3" y1="0" x2="3" y2="34" stroke="rgba(255, 253, 248, 0.25)" strokeWidth="0.8" />
        </pattern>
      </defs>

      {/* Tight contact shadow directly beneath tape */}
      <path
        d="M5 4 L91 5 L88 11 L92 17 L89 23 L93 30 L4 31 L8 24 L4 18 L9 11 Z"
        fill="rgba(23, 45, 77, 0.2)"
        transform="translate(1.5, 2.5)"
        filter="url(#tape-torn)"
      />

      {/* Translucent torn masking tape body */}
      <g filter="url(#tape-torn)">
        <path
          d="M5 4 L91 5 L88 11 L92 17 L89 23 L93 30 L4 31 L8 24 L4 18 L9 11 Z"
          fill={`url(#tapeBody-${variant})`}
        />
        <path
          d="M5 4 L91 5 L88 11 L92 17 L89 23 L93 30 L4 31 L8 24 L4 18 L9 11 Z"
          fill={`url(#crepeLines-${variant})`}
        />
        {/* Torn pale fiber edge highlights on both ends */}
        <path d="M5.5 5 L9 11 L4.5 18 L8 24 L4.5 30" stroke="rgba(255, 253, 248, 0.65)" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M90.5 6 L88 11 L91.5 17 L89 23 L92.5 29" stroke="rgba(255, 253, 248, 0.65)" strokeWidth="1.2" strokeLinecap="round" />
        {/* Faint adhesive wrinkle highlight diagonally across middle */}
        <path d="M22 6 C34 14 48 18 66 28" stroke="rgba(255, 253, 248, 0.4)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M23 7 C35 15 49 19 67 29" stroke="rgba(148, 118, 72, 0.14)" strokeWidth="1" strokeLinecap="round" />
      </g>
    </svg>
  );
}
