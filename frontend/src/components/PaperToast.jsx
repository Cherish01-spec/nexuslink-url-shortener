import { useEffect, useState } from 'react';
import MaskingTape from './MaskingTape.jsx';
import PaperIcon from './PaperIcon.jsx';

export default function PaperToast({ notice, onClose }) {
  const [paused, setPaused] = useState(false);
  const urgent = notice?.kind === 'error';

  useEffect(() => {
    if (!notice?.visible) {
      setPaused(false);
      return;
    }
    const escape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', escape);
    const timer = !paused && notice.kind === 'validation' ? setTimeout(onClose, 5000) : null;
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', escape);
    };
  }, [notice, paused, onClose]);

  return (
    <div
      id="customAlert"
      className={`paper-toast${notice?.visible ? ' show' : ''}`}
      data-kind={notice?.kind}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setPaused(true); }}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <MaskingTape variant="toast" className="paper-toast__tape" />
      {notice && <PaperIcon name={notice.icon} />}
      <div id="alertMessage" className="paper-toast__message" role={urgent ? 'alert' : 'status'} aria-atomic="true">
        <div aria-hidden={!notice?.visible}>
          <strong>{notice?.title}</strong>
          {notice?.message}
        </div>
      </div>
      <button
        id="closeAlert"
        aria-hidden={!notice?.visible}
        disabled={!notice?.visible}
        type="button"
        className="paper-toast__close"
        onClick={onClose}
        aria-label="Close notification"
      >
        {notice && <PaperIcon name="delete-sign" />}
      </button>
    </div>
  );
}
