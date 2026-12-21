import PaperIcon from './PaperIcon.jsx';
import PaperButton from './PaperButton.jsx';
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
            <PaperButton href="/" className="expired-cta">
              Create a new link <PaperIcon name="right" />
            </PaperButton>
            <a className="icon-credit" href="https://icons8.com/" rel="noreferrer" aria-label="Icons by Icons8">Icons8</a>
          </section>
        </div>
      </main>
    </div>
  );
}
