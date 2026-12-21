import { useEffect, useState } from 'react';
import PaperIcon from './PaperIcon.jsx';

function formatTimeRemaining(diffMs) {
  if (diffMs <= 0) return 'Time’s up! Make a fresh link.';

  const totalMinutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) return `Expires in ${hours}h ${minutes}m`;
  if (minutes > 0) return `Expires in ${minutes}m`;
  return 'Less than a minute left';
}

export default function ResultTicket({ shortUrl, expiresAt, copied, onCopy }) {
  const [expiryLabel, setExpiryLabel] = useState('');

  useEffect(() => {
    const target = Date.parse(expiresAt);
    if (Number.isNaN(target)) {
      setExpiryLabel('');
      return;
    }

    let timer;
    function updateCountdown() {
      clearTimeout(timer);
      if (document.hidden) return;
      const remaining = target - Date.now();
      setExpiryLabel(formatTimeRemaining(remaining));
      if (remaining > 0) {
        const nextMinute = remaining % 60_000 + 1;
        timer = setTimeout(updateCountdown, Math.min(remaining, nextMinute));
      }
    }

    updateCountdown();
    document.addEventListener('visibilitychange', updateCountdown);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', updateCountdown);
    };
  }, [expiresAt]);

  if (!shortUrl) return null;

  return (
    <div className="result-ticket-wrap">
      <button
        id="resultBox"
        type="button"
        className={`result-ticket${copied ? ' is-copied' : ''}`}
        onClick={onCopy}
        aria-label={`Copy short link ${shortUrl}`}
      >
        <span className="result-ticket__inner">
          <span className="result-ticket__label">Snip! Your short link is ready.</span>
          <strong id="shortLinkOutput" className="result-ticket__url">
            {shortUrl}
          </strong>
          <span id="copyText" className="result-ticket__action">
            {copied ? (
              <>
                <PaperIcon name="approval" /> Copied! Ready to paste.
              </>
            ) : (
              <>
                <PaperIcon name="copy" /> Click to copy
              </>
            )}
          </span>
          {expiryLabel && (
            <span className="result-ticket__expiry">
              <PaperIcon name="clock" /> {expiryLabel}
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
