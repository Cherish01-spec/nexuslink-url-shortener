import { useEffect, useState } from 'react';
import { FcOk, FcDocument, FcClock } from 'react-icons/fc';

function formatTimeRemaining(expiresAtIso, nowMs) {
  if (!expiresAtIso) return '';
  const targetMs = new Date(expiresAtIso).getTime();
  if (Number.isNaN(targetMs)) return '';

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) return 'Expired';

  const totalMinutes = Math.floor(diffMs / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 0) return `Expires in ${hours}h ${minutes}m`;
  if (minutes > 0) return `Expires in ${minutes}m`;
  return 'Expires in less than 1m';
}

export default function ResultTicket({ shortUrl, expiresAt, copied, onCopy }) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!expiresAt) return undefined;
    setNowMs(Date.now());
    const timer = setInterval(() => setNowMs(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, [expiresAt]);

  if (!shortUrl) return null;

  const expiryLabel = formatTimeRemaining(expiresAt, nowMs);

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
