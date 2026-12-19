import { memo } from 'react';
import './DeveloperSignature.css';

const DeveloperSignature = memo(function DeveloperSignature() {
  return (
    <div className="dev-signature" role="img" aria-label="Crafted by Cherish">
      <span className="dev-signature__prefix" aria-hidden="true">
        Crafted by
      </span>

      <svg
        className="dev-signature__svg"
        viewBox="0 0 260 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Expressive sweeping capital "C" */}
        <path
          className="dev-signature__stroke dev-signature__stroke--c"
          pathLength="100"
          d="M96 18 C74 8, 36 17, 22 46 C10 71, 24 91, 56 88 C78 86, 98 76, 114 63"
          stroke="#F8EED8"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Connected flowing "herish" autograph */}
        <path
          className="dev-signature__stroke dev-signature__stroke--body"
          pathLength="100"
          d="M84 74 C96 58, 111 32, 112 22 C113 15, 106 16, 103 27 C99 42, 95 62, 94 75 C101 62, 112 50, 119 51 C124 52, 121 67, 124 72 C127 76, 138 68, 146 58 C151 51, 148 45, 142 47 C135 50, 131 63, 136 70 C141 76, 154 68, 161 55 C164 49, 162 46, 167 48 C171 50, 169 66, 172 70 C176 74, 184 65, 190 52 C192 58, 190 67, 194 70 C198 73, 207 64, 213 50 C216 44, 210 43, 208 49 C206 56, 214 60, 211 69 C209 75, 202 74, 203 70 C205 65, 219 56, 232 32 C238 20, 233 13, 229 24 C224 38, 220 58, 220 71 C226 59, 237 47, 243 49 C247 51, 243 65, 248 68 C252 70, 256 66, 258 62"
          stroke="#F8EED8"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Delicate ink dot over the "i" */}
        <circle
          className="dev-signature__dot"
          cx="192.5"
          cy="38"
          r="2.4"
          fill="#F8EED8"
        />

        {/* Tapered golden-yellow underline #1 (longer, slightly wavy) */}
        <path
          className="dev-signature__underline dev-signature__underline--1"
          pathLength="100"
          d="M110 92 C142 87, 184 84, 226 85"
          stroke="#F7C344"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Tapered golden-yellow underline #2 (shorter echo beneath) */}
        <path
          className="dev-signature__underline dev-signature__underline--2"
          pathLength="100"
          d="M140 103 C162 99, 188 97, 209 98"
          stroke="#F7C344"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
});

export default DeveloperSignature;
