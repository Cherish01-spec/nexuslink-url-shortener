import PaperIcon from './PaperIcon.jsx';
import PaperDefs from './PaperDefs.jsx';
import PaperBackdrop from './PaperBackdrop.jsx';
import MaskingTape from './MaskingTape.jsx';
import './ExpiredLinkPage.css';

export default function ExpiredLinkPage() {
  return (
    <div className="page-shell">
      <PaperDefs />
      <PaperBackdrop />

      <main className="expired-stage">
        <div className="paper-stack expired-card-stack">
          <div className="paper-backing paper-backing--kraft" aria-hidden="true" />
          <div className="paper-backing paper-backing--dusty" aria-hidden="true" />

          <section className="paper-sheet expired-sheet" aria-labelledby="expiredHeading">
            <span className="paper-sheet__edge" aria-hidden="true" />
            <MaskingTape variant="tl" />
            <MaskingTape variant="tr" />

            <h1 id="expiredHeading" className="expired-title">
              Snip! This link is gone.
            </h1>
            <p className="expired-desc">
              NexusLink links are valid for 24 hours. Check the address or ask for a fresh link.
            </p>
            <a href="/" className="paper-btn expired-cta">
              <span className="paper-btn__layer paper-btn__layer--bottom" aria-hidden="true" />
              <span className="paper-btn__layer paper-btn__layer--mid" aria-hidden="true" />
              <span className="paper-btn__face" aria-hidden="true" />
              <span className="paper-btn__content">
                Create a new link <PaperIcon name="right" />
              </span>
            </a>
            <a className="icon-credit" href="https://icons8.com/" rel="noreferrer">Icons by Icons8</a>
          </section>
        </div>
      </main>
    </div>
  );
}
