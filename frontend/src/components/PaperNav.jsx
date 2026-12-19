import { LuArrowRight, LuLink } from 'react-icons/lu';
import PaperButton from './PaperButton.jsx';

export default function PaperNav({ onCtaClick }) {
  return (
    <header className="paper-nav-wrap">
      <nav className="paper-nav" aria-label="Main navigation">
        <a href="#home" className="paper-logo" aria-label="NexusLink home">
          <LuLink className="icon-inline paper-logo__icon" aria-hidden="true" />
          <span className="paper-logo__text">
            Nexus<span className="paper-logo__accent">Link</span>
          </span>
        </a>

        <PaperButton onClick={onCtaClick} className="paper-nav__cta">
          Shorten Free <LuArrowRight className="icon-inline" aria-hidden="true" />
        </PaperButton>
      </nav>

      {/* Torn bottom edge with exposed pale-cream inner paper pulp fiber rim */}
      <svg
        className="paper-nav__edge"
        viewBox="0 0 1440 28"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 0 L1440 0 L1440 16 C1390 21 1340 13 1280 18 C1210 23 1150 14 1090 20 C1020 25 960 12 890 17 C820 22 760 15 700 21 C630 26 570 13 500 18 C430 22 370 14 300 20 C230 25 170 12 100 18 C60 21 28 16 0 19 Z"
          fill="#EAE2D2"
          filter="url(#edge-torn)"
        />
        <path
          d="M0 0 L1440 0 L1440 11 C1390 16 1340 8 1280 13 C1210 18 1150 9 1090 15 C1020 20 960 7 890 12 C820 17 760 10 700 16 C630 21 570 8 500 13 C430 17 370 9 300 15 C230 20 170 7 100 13 C60 16 28 11 0 14 Z"
          fill="url(#pat-navy)"
          filter="url(#edge-torn)"
        />
      </svg>
    </header>
  );
}
