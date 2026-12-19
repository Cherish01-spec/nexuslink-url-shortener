import navyTex from '../assets/textures/navy-cardstock.jpg';
import dustyTex from '../assets/textures/dusty-blue.jpg';
import kraftTex from '../assets/textures/kraft-paper.jpg';
import creamTex from '../assets/textures/cream-cotton.jpg';
import yellowTex from '../assets/textures/yellow-cardstock.jpg';

export default function PaperDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', overflow: 'hidden', pointerEvents: 'none' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Shared real photographic paper material patterns */}
        <pattern id="pat-navy" patternUnits="userSpaceOnUse" width="320" height="320">
          <image href={navyTex} x="0" y="0" width="320" height="320" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <pattern id="pat-dusty" patternUnits="userSpaceOnUse" width="300" height="300">
          <image href={dustyTex} x="0" y="0" width="300" height="300" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <pattern id="pat-kraft" patternUnits="userSpaceOnUse" width="280" height="280">
          <image href={kraftTex} x="0" y="0" width="280" height="280" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <pattern id="pat-cream" patternUnits="userSpaceOnUse" width="220" height="220">
          <image href={creamTex} x="0" y="0" width="220" height="220" preserveAspectRatio="xMidYMid slice" />
        </pattern>
        <pattern id="pat-yellow" patternUnits="userSpaceOnUse" width="220" height="220">
          <image href={yellowTex} x="0" y="0" width="220" height="220" preserveAspectRatio="xMidYMid slice" />
        </pattern>

        {/* Subtle scissor-cut edge imperfections — never applied to readable text */}
        <filter id="edge-handcut" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.045 0.065"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="2.4"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Rougher hand-torn edge with natural fibrous boundaries */}
        <filter id="edge-torn" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032 0.088"
            numOctaves="4"
            seed="19"
            result="tearNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="tearNoise"
            scale="5.8"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Micro-rough ink wobble for hand-drawn underlines & decorative outlines */}
        <filter id="ink-wobble" x="-10%" y="-24%" width="120%" height="148%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="turbulence"
            baseFrequency="0.09"
            numOctaves="2"
            seed="3"
            result="inkNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="inkNoise"
            scale="1.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Crepe paper torn displacement for realistic masking tape */}
        <filter id="tape-torn" x="-14%" y="-20%" width="128%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.08 0.14"
            numOctaves="3"
            seed="42"
            result="tapeNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="tapeNoise"
            scale="3.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        {/* Tactile grain overlay for red cardstock scissors handles */}
        <filter id="red-cardstock-grain" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            seed="11"
            result="grain"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.28  0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0.22 0"
            in="grain"
            result="tintGrain"
          />
          <feComposite in="tintGrain" in2="SourceGraphic" operator="atop" result="textured" />
          <feBlend in="SourceGraphic" in2="textured" mode="multiply" />
        </filter>
      </defs>
    </svg>
  );
}
