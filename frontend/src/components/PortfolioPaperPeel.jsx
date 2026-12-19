import './PortfolioPaperPeel.css';

// Portfolio destination URL
export const PORTFOLIO_URL = 'https://www.cherishkumarsatpathy.me/';

export default function PortfolioPaperPeel() {
  return (
    <a
      href={PORTFOLIO_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="portfolio-paper-peel"
      aria-label="View more works by Cherish (opens in a new tab)"
    >
      {/* Layered physical paper-peel SVG artwork (bottom-right corner) */}
      <svg
        className="paper-peel__svg"
        viewBox="0 0 280 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Warm golden-yellow paper tint over the existing gouache texture */}
          <linearGradient id="peelYellowShade" x1="260" y1="190" x2="80" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4B92D" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#F8C443" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFD66B" stopOpacity="0.32" />
          </linearGradient>

          {/* Realistic diagonal cast shadow beneath the folded cream flap */}
          <linearGradient id="peelCastShadow" x1="126" y1="78" x2="176" y2="128" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(16, 44, 76, 0.42)" />
            <stop offset="45%" stopColor="rgba(16, 44, 76, 0.16)" />
            <stop offset="100%" stopColor="rgba(16, 44, 76, 0)" />
          </linearGradient>

          {/* Curved cream/off-white underside shading */}
          <linearGradient id="peelCreamShade" x1="100" y1="68" x2="195" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8BD8B" stopOpacity="0.65" />
            <stop offset="32%" stopColor="#EAD8B2" stopOpacity="0.35" />
            <stop offset="68%" stopColor="#FFF5DC" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#DFCAA0" stopOpacity="0.55" />
          </linearGradient>

          {/* Soft drop shadow for the peeled flap */}
          <filter id="peelFlapShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="-2" dy="-3" stdDeviation="4" floodColor="#0d2240" floodOpacity="0.34" />
            <feDropShadow dx="2" dy="4" stdDeviation="5" floodColor="#0d2240" floodOpacity="0.32" />
          </filter>
        </defs>

        {/* LAYER 1: Golden-yellow textured paper revealed underneath */}
        <g className="paper-peel__underlay">
          <path
            d="M280 200 L280 14 C236 32 178 74 114 126 C68 164 34 186 12 200 Z"
            fill="url(#pat-yellow)"
          />
          <path
            d="M280 200 L280 14 C236 32 178 74 114 126 C68 164 34 186 12 200 Z"
            fill="url(#peelYellowShade)"
          />
          {/* Subtle inner torn shadow hugging the diagonal fold */}
          <path
            className="paper-peel__shadow"
            d="M280 200 L280 14 C236 32 178 74 114 126 C68 164 34 186 12 200 Z"
            fill="url(#peelCastShadow)"
          />
        </g>

        {/* LAYER 2: Curled cream-cotton folded paper underside */}
        <g className="paper-peel__flap" filter="url(#peelFlapShadow)">
          {/* Exposed pale paper thickness edge along fold rim */}
          <path
            d="M12 200 C40 166 72 118 96 66 C138 48 194 28 280 14 C228 60 168 112 106 156 C66 184 36 194 12 200 Z"
            fill="#FFF5DC"
            transform="translate(-1.5, -1.5)"
            filter="url(#edge-torn)"
          />
          {/* Textured cotton cream underside */}
          <path
            d="M12 200 C40 166 72 118 96 66 C138 48 194 28 280 14 C228 60 168 112 106 156 C66 184 36 194 12 200 Z"
            fill="url(#pat-cream)"
            filter="url(#edge-torn)"
          />
          <path
            d="M12 200 C40 166 72 118 96 66 C138 48 194 28 280 14 C228 60 168 112 106 156 C66 184 36 194 12 200 Z"
            fill="url(#peelCreamShade)"
            filter="url(#edge-torn)"
          />
          {/* Soft physical crease highlight along curved inner ridge */}
          <path
            d="M102 68 C132 94 166 106 198 116"
            stroke="rgba(255, 250, 236, 0.72)"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      </svg>

      {/* Handwritten clickable message resting directly on the exposed yellow paper */}
      <span className="paper-peel__label">
        <span className="paper-peel__text-row">
          <span className="paper-peel__text">View more works</span>
          <svg
            className="paper-peel__arrow"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 14.5 L14 4 M8 3.6 L14.4 3.6 L14.4 10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        {/* Thin imperfect hand-drawn underline */}
        <svg
          className="paper-peel__underline"
          viewBox="0 0 132 8"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 5.5 C36 2.5, 92 2.2, 130 4.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </a>
  );
}
