import PaperIcon from './PaperIcon.jsx';
import PaperButton from './PaperButton.jsx';

/*! @license Phosphor Link duotone SVG in the NexusLink wordmark
MIT License

Copyright (c) 2020 Phosphor Icons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
export default function PaperNav({ onCtaClick }) {
  return (
    <header className="paper-nav-wrap">
      <nav className="paper-nav" aria-label="Main navigation">
        <div className="paper-brand">
          <a href="#home" className="paper-logo" aria-label="NexusLink home">
            <svg className="icon-inline paper-logo__icon" aria-hidden="true" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256">
              <path d="M218.34,119.6,183.6,154.34a46.58,46.58,0,0,1-44.31,12.26c-.31.34-.62.67-.95,1L103.6,202.34A46.63,46.63,0,1,1,37.66,136.4L72.4,101.66A46.6,46.6,0,0,1,116.71,89.4c.31-.34.62-.67,1-1L152.4,53.66a46.63,46.63,0,0,1,65.94,65.94Z" opacity="0.2" />
              <path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,7.78,8.22H152a8,8,0,0,0,8-7.78A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z" />
            </svg>
            <span className="paper-logo__text">
              Nexus<span className="paper-logo__accent">Link</span>
            </span>
          </a>
          {/* The portfolio renders its contact heading after the initial anchor jump. */}
          <a className="paper-nav__contact" href="https://www.cherishkumarsatpathy.me/#contact:~:text=Let%27s%20Create">
            Contact
          </a>
        </div>

        <PaperButton onClick={onCtaClick} className="paper-nav__cta">
          Shorten Free <PaperIcon name="right" />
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
