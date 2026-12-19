export default function ScissorsIcon({ className = '' }) {
  return (
    <>
      <svg
        className={`custom-scissors ${className}`}
        viewBox="0 0 120 120"
        width="88"
        height="88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Red paper-cut scissors"
      >
        <defs>
          <linearGradient id="bladeTop" x1="20" y1="20" x2="105" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="48%" stopColor="#E4E9EF" />
            <stop offset="82%" stopColor="#C9D2DC" />
            <stop offset="100%" stopColor="#DCE3EA" />
          </linearGradient>

          <linearGradient id="bladeBottom" x1="20" y1="100" x2="105" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EFF3F7" />
            <stop offset="52%" stopColor="#C7D0DA" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          <linearGradient id="redHandle" x1="8" y1="15" x2="48" y2="105" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E84A43" />
            <stop offset="38%" stopColor="#CE2A24" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>

          <linearGradient id="redHandleEdge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8A1A1A" />
            <stop offset="100%" stopColor="#5F1111" />
          </linearGradient>

          <linearGradient id="goldPivot" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="48%" stopColor="#EAB82E" />
            <stop offset="100%" stopColor="#A16E08" />
          </linearGradient>
        </defs>

        {/* Dashed hand-drawn vertical cut line */}
        <line
          x1="60"
          y1="-16"
          x2="60"
          y2="132"
          stroke="rgba(247, 242, 232, 0.78)"
          strokeWidth="2.1"
          strokeDasharray="5 5"
          strokeLinecap="round"
          filter="url(#ink-wobble)"
        />
      </svg>

      {/* Freshly snipped paper flecks */}
      <svg className="shred shred--1" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M55 96 L59 99 L57 103 L53 100 Z" fill="url(#pat-yellow)" stroke="#242424" strokeWidth="0.9" filter="url(#edge-handcut)" />
      </svg>
      <svg className="shred shred--2" viewBox="0 0 120 120" aria-hidden="true">
        <path d="M64 100 L68 102 L66 106 L62 104 Z" fill="url(#pat-cream)" stroke="#242424" strokeWidth="0.7" filter="url(#edge-handcut)" />
      </svg>
      <svg className="shred shred--3" viewBox="0 0 120 120" aria-hidden="true">
        <rect x="58" y="102" width="4.8" height="2.6" transform="rotate(-26 60.4 103.3)" fill="url(#pat-yellow)" />
      </svg>

      {/* Upside down so blades slice straight downward through the cut paper ribbon */}
      {/* Lower blade + top red cardstock handle */}
      <svg className="scissors-blade-bottom" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <g transform="rotate(90 60 60)">
          {/* Exposed blade base shadow thickness */}
          <path
            d="M48 56 L109 61 C112 61.3 112.2 64.2 108.5 64.8 L50 67.4 C46 67.6 43.8 63 48 56 Z"
            fill="#475569"
            transform="translate(1, 1.4)"
          />
          <path
            d="M48 56 L109 61 C112 61.3 112.2 64.2 108.5 64.8 L50 67.4 C46 67.6 43.8 63 48 56 Z"
            fill="url(#bladeBottom)"
            stroke="#242424"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M54 60.4 L105.5 62.6" stroke="#FFFDF8" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />

          {/* Handle neck + finger loop with real cardstock thickness & grain */}
          <g filter="url(#red-cardstock-grain)">
            <path d="M50 61 L35 45 C32 42 30 39 28 36" stroke="#242424" strokeWidth="13.5" strokeLinecap="round" />
            <path d="M50 61 L35 45 C32 42 30 39 28 36" stroke="url(#redHandleEdge)" strokeWidth="10.2" strokeLinecap="round" />
            <path d="M50 60 L35 44 C32 41 30 38 28 35" stroke="url(#redHandle)" strokeWidth="7.4" strokeLinecap="round" />

            <ellipse cx="24" cy="33" rx="15" ry="12" transform="rotate(-18 24 33)" fill="none" stroke="#242424" strokeWidth="13.5" />
            <ellipse cx="24" cy="33.8" rx="15" ry="12" transform="rotate(-18 24 33.8)" fill="none" stroke="url(#redHandleEdge)" strokeWidth="9.8" />
            <ellipse cx="24" cy="32" rx="15" ry="12" transform="rotate(-18 24 32)" fill="none" stroke="url(#redHandle)" strokeWidth="7.8" />
            {/* Exposed pale-pink fiber rim catchlight */}
            <ellipse cx="24" cy="31.3" rx="15" ry="12" transform="rotate(-18 24 31.3)" fill="none" stroke="#FCDADA" strokeWidth="1.2" opacity="0.72" />
          </g>
        </g>
      </svg>

      {/* Upper blade + bottom red cardstock handle */}
      <svg className="scissors-blade-top" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <g transform="rotate(90 60 60)">
          <path
            d="M48 64 L109 59 C112 58.7 112.2 55.8 108.5 55.2 L50 52.6 C46 52.4 43.8 57 48 64 Z"
            fill="#475569"
            transform="translate(1, 1.4)"
          />
          <path
            d="M48 64 L109 59 C112 58.7 112.2 55.8 108.5 55.2 L50 52.6 C46 52.4 43.8 57 48 64 Z"
            fill="url(#bladeTop)"
            stroke="#242424"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M54 57 L104 57.1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />

          <g filter="url(#red-cardstock-grain)">
            <path d="M50 59 L35 75 C32 78 30 81 28 84" stroke="#242424" strokeWidth="13.5" strokeLinecap="round" />
            <path d="M50 59 L35 75 C32 78 30 81 28 84" stroke="url(#redHandleEdge)" strokeWidth="10.2" strokeLinecap="round" />
            <path d="M50 58 L35 74 C32 77 30 80 28 83" stroke="url(#redHandle)" strokeWidth="7.4" strokeLinecap="round" />

            <ellipse cx="24" cy="87" rx="15" ry="12" transform="rotate(18 24 87)" fill="none" stroke="#242424" strokeWidth="13.5" />
            <ellipse cx="24" cy="87.8" rx="15" ry="12" transform="rotate(18 24 87.8)" fill="none" stroke="url(#redHandleEdge)" strokeWidth="9.8" />
            <ellipse cx="24" cy="86" rx="15" ry="12" transform="rotate(18 24 86)" fill="none" stroke="url(#redHandle)" strokeWidth="7.8" />
            <ellipse cx="24" cy="85.3" rx="15" ry="12" transform="rotate(18 24 85.3)" fill="none" stroke="#FCDADA" strokeWidth="1.2" opacity="0.72" />
          </g>
        </g>
      </svg>

      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <g transform="rotate(90 60 60)">
          {/* Stacked brass paper-fastener brad */}
          <circle cx="54.2" cy="61.2" r="7.2" fill="#242424" />
          <circle cx="54" cy="60.4" r="6.1" fill="#8A5E08" />
          <circle cx="54" cy="59.3" r="5.7" fill="url(#goldPivot)" stroke="#FEF9C3" strokeWidth="1.1" />
          <line x1="51.5" y1="57.7" x2="56.5" y2="61.1" stroke="#242424" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="52.5" cy="57.2" r="1" fill="#FFFDF8" opacity="0.85" />
        </g>
      </svg>
    </>
  );
}
