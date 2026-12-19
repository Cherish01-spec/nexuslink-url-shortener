import { useEffect, useState } from 'react';
import { FcOk, FcDocument, FcClock } from 'react-icons/fc';

function formatTimeRemaining(diffMs) {
  if (diffMs <= 0) return 'Expired';

  const totalMinutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) return `Expires in ${hours}h ${minutes}m`;
  if (minutes > 0) return `Expires in ${minutes}m`;
  return 'Expires in less than 1m';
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
        aria-live="polite"
        aria-label={`Copy short link ${shortUrl}`}
      >
        <span className="result-ticket__inner">
          <span className="result-ticket__label">Your short link:</span>
          <strong id="shortLinkOutput" className="result-ticket__url">
            {shortUrl}
          </strong>
          <span id="copyText" className="result-ticket__action">
            {copied ? (
              <>
                — Copied! <FcOk className="icon-inline" />
              </>
            ) : (
              <>
                — Click to copy <FcDocument className="icon-inline" />
              </>
            )}
          </span>
          {expiryLabel && (
            <span className="result-ticket__expiry">
              <FcClock className="icon-inline" /> {expiryLabel}
            </span>
          )}
        </span>
      </button>
    </div>
  );
}
