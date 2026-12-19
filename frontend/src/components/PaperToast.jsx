import { FcHighPriority } from 'react-icons/fc';
import MaskingTape from './MaskingTape.jsx';

export default function PaperToast({ visible, message, onClose }) {
  return (
    <div
      id="customAlert"
      className={`paper-toast${visible ? ' show' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <MaskingTape variant="toast" className="paper-toast__tape" />
      <span className="paper-toast__icon" aria-hidden="true">
        <FcHighPriority />
      </span>
      <span id="alertMessage" className="paper-toast__message">
        {message}
      </span>
      <button
        id="closeAlert"
        tabIndex={visible ? 0 : -1}
        type="button"
        className="paper-toast__close"
        onClick={onClose}
        aria-label="Close notification"
      >
        &times;
      </button>
    </div>
  );
}
