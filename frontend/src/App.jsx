import { useState, useRef, useLayoutEffect } from 'react';
import {
  FcLink,
  FcClock,
  FcAlarmClock,
  FcOk,
  FcFlashOn,
  FcTodoList,
} from 'react-icons/fc';
import PaperDefs from './components/PaperDefs.jsx';
import PaperBackdrop from './components/PaperBackdrop.jsx';
import PaperNav from './components/PaperNav.jsx';
import PaperButton from './components/PaperButton.jsx';
import MaskingTape from './components/MaskingTape.jsx';
import ScissorsIcon from './components/ScissorsIcon.jsx';
import ResultTicket from './components/ResultTicket.jsx';
import PaperToast from './components/PaperToast.jsx';
import DeveloperSignature from './components/DeveloperSignature.jsx';
import PortfolioPaperPeel from './components/PortfolioPaperPeel.jsx';
import ExpiredLinkPage from './components/ExpiredLinkPage.jsx';
import { validateUrl } from './utils/validateUrl.js';

const API_BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const API_URL = `${API_BASE_URL}/api/shorten`;
const REQUEST_TIMEOUT_MS = 12_000;

const FEATURE_BADGES = [
  { icon: FcOk, label: 'No login required' },
  { icon: FcFlashOn, label: 'Instant results' },
  { icon: FcAlarmClock, label: 'Expires in 24 hours' },
  { icon: FcTodoList, label: 'Copy with one click' },
];

export default function App() {
  const isExpiredRoute =
    typeof window !== 'undefined' && /^\/expired\/?$/.test(window.location.pathname);

  const [shortUrl, setShortUrl] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const inputRef = useRef(null);
  const scissorsRef = useRef(null);
  const requestRef = useRef(null);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useLayoutEffect(() => {
    window.dispatchEvent(new Event('nexus-ready'));

    const syncVisibility = () => {
      document.documentElement.classList.toggle('page-hidden', document.hidden);
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      document.documentElement.classList.remove('page-hidden');
      requestRef.current?.abort();
      requestRef.current = null;
      clearTimeout(toastTimerRef.current);
      clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToast({ visible: true, message });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3500);
  };

  const closeToast = () => {
    clearTimeout(toastTimerRef.current);
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const focusShortener = () => {
    inputRef.current?.focus();
  };

  const handleShorten = async (event) => {
    if (event) event.preventDefault();
    if (requestRef.current) return;

    const urlInput = inputRef.current.value;
    const validation = validateUrl(urlInput);
    if (!validation.valid) {
      showToast(validation.error);
      return;
    }

    for (const animation of scissorsRef.current.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
    }
    scissorsRef.current.classList.remove('at-rest');
    setLoading(true);
    setShortUrl('');
    setExpiresAt('');
    setCopied(false);

    const controller = new AbortController();
    requestRef.current = controller;
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: validation.url }),
        signal: controller.signal,
      });

      if (response.ok) {
        const data = await response.json();
        setShortUrl(data.shortUrl);
        setExpiresAt(data.expiresAt || '');
        if (inputRef.current?.value === urlInput) inputRef.current.value = '';
      } else if (response.status === 429) {
        showToast('Too many requests. Please wait a moment and try again.');
      } else if (response.status === 503) {
        showToast('Service is temporarily unavailable. Please try again soon.');
      } else {
        let errorMessage = 'Failed to shorten URL. Please try again.';
        try {
          const errData = await response.json();
          if (errData?.error) errorMessage = errData.error;
        } catch {
          // Keep default user-friendly message when body is non-JSON
        }
        showToast(errorMessage);
      }
    } catch (error) {
      if (!requestRef.current) return;
      if (error?.name === 'AbortError') {
        showToast('Request timed out. Please try again.');
      } else {
        console.error('API Connection Error:', error);
        showToast('Cannot connect to server. Is the backend running?');
      }
    } finally {
      clearTimeout(timeoutId);
      if (requestRef.current) {
        requestRef.current = null;
        setLoading(false);
      }
    }
  };

  const handleCopy = async () => {
    if (!shortUrl) return;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shortUrl);
      } else {
        const helper = document.createElement('textarea');
        helper.value = shortUrl;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        if (!ok) throw new Error('Clipboard fallback failed');
      }
      setCopied(true);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Failed to copy to clipboard.');
    }
  };

  if (isExpiredRoute) {
    return <ExpiredLinkPage />;
  }

  return (
    <div className="page-shell">
      <PaperDefs />
      <PaperBackdrop />
      <PaperNav onCtaClick={focusShortener} />

      <main id="home" className="hero">
        <div className="scissors-stage">
          <div className="scissors-container">
            <div className="tape-ribbon tape-left">
              <svg className="tape-ribbon__svg" viewBox="0 0 128 62" preserveAspectRatio="none" aria-hidden="true">
                {/* Base cardstock thickness layer */}
                <path
                  d="M15 4 L122 4 L117 19 L123 33 L116 46 L121 57 L15 57 L4 30 Z"
                  fill="#9E730B"
                  transform="translate(1.5, 4)"
                  filter="url(#edge-handcut)"
                />
                {/* Exposed pale inner paper cross-section along freshly cut inner edge */}
                <path
                  d="M122 4 L117 19 L123 33 L116 46 L121 57"
                  stroke="#EFE8D4"
                  strokeWidth="3.2"
                  fill="none"
                  transform="translate(1.2, 0)"
                />
                {/* Real gouache-painted yellow cardstock body */}
                <path
                  d="M15 4 L122 4 L117 19 L123 33 L116 46 L121 57 L15 57 L4 30 Z"
                  fill="url(#pat-yellow)"
                  stroke="#242424"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  filter="url(#edge-handcut)"
                />
                {/* Subtle top edge studio catchlight */}
                <path d="M18 8 L115 8" stroke="#FFF9DB" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
              </svg>
              <span className="tape-ribbon__text">URL</span>
            </div>

            <div
              className="scissors-icon"
              ref={scissorsRef}
              onAnimationEnd={(event) => {
                if (event.animationName === 'snipPress') event.currentTarget.classList.add('at-rest');
              }}
            >
              <ScissorsIcon />
            </div>

            <div className="tape-ribbon tape-right">
              <svg className="tape-ribbon__svg" viewBox="0 0 202 62" preserveAspectRatio="none" aria-hidden="true">
                {/* Base cardstock thickness layer */}
                <path
                  d="M6 4 L187 4 L198 30 L187 57 L5 57 L11 43 L4 30 L10 16 Z"
                  fill="#9E730B"
                  transform="translate(1.5, 4)"
                  filter="url(#edge-handcut)"
                />
                {/* Exposed pale inner paper cross-section along freshly cut inner edge */}
                <path
                  d="M6 4 L10 16 L4 30 L11 43 L5 57"
                  stroke="#EFE8D4"
                  strokeWidth="3.2"
                  fill="none"
                  transform="translate(-1.2, 0)"
                />
                {/* Real gouache-painted yellow cardstock body */}
                <path
                  d="M6 4 L187 4 L198 30 L187 57 L5 57 L11 43 L4 30 L10 16 Z"
                  fill="url(#pat-yellow)"
                  stroke="#242424"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  filter="url(#edge-handcut)"
                />
                <path d="M13 8 L182 8" stroke="#FFF9DB" strokeWidth="1.8" strokeLinecap="round" opacity="0.65" />
              </svg>
              <span className="tape-ribbon__text">Shortener</span>
            </div>
          </div>

          <div className="snip-note" aria-hidden="true">
            <svg className="snip-note__arrow" viewBox="0 0 36 26" fill="none" filter="url(#ink-wobble)">
              <path
                d="M28 22 C18 20 10 14 5 5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M3 12 L4.5 4.2 L12 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="snip-note__label">snip!</span>
          </div>
        </div>

        <h1 className="hero-title">
          Shorten. Share.{' '}
          <span className="hero-title__highlight">
            Simplify.
            <svg
              className="hero-title__swoop"
              viewBox="0 0 220 16"
              preserveAspectRatio="none"
              aria-hidden="true"
              filter="url(#ink-wobble)"
            >
              <path
                className="hero-title__swoop-path"
                d="M4 11 C58 3, 152 3, 216 9"
                fill="none"
                stroke="#242424"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <p className="hero-subtitle">
          Turn long URLs into short, shareable links instantly. Free to use, no sign-up required. Links expire after 24 hours.
        </p>

        <div className="hero-input-region" style={{ position: 'relative', width: '100%', maxWidth: '684px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="paper-stack">
            {/* Slightly misaligned physical backing sheets */}
            <div className="paper-backing paper-backing--kraft" aria-hidden="true" />
            <div className="paper-backing paper-backing--dusty" aria-hidden="true" />

            <form className="paper-sheet" onSubmit={handleShorten} noValidate>
              {/* Subtle exposed cotton cardstock thickness frame */}
              <span className="paper-sheet__edge" aria-hidden="true" />

              {/* Realistic translucent torn crepe masking tape strips */}
              <MaskingTape variant="tl" />
              <MaskingTape variant="tr" />

              <div className="url-input-row">
                <label htmlFor="longUrlInput" className="sr-only">
                  Long URL to shorten
                </label>
                <input
                  ref={inputRef}
                  type="url"
                  inputMode="url"
                  autoComplete="url"
                  id="longUrlInput"
                  className="paper-input"
                  placeholder="Paste your long URL here... (e.g. example.com/page)"
                />
                <PaperButton
                  id="shortenBtn"
                  type="submit"
                  disabled={loading}
                  className="shorten-btn"
                >
                  {loading ? (
                    <>
                      <FcClock className="icon-inline" /> Shortening...
                    </>
                  ) : (
                    <>
                      <FcLink className="icon-inline" /> Shorten
                    </>
                  )}
                </PaperButton>
              </div>

              <div className="paper-badges" role="group" aria-label="Key benefits">
                {FEATURE_BADGES.map(({ icon: Icon, label }) => (
                  <span key={label} className="paper-badge">
                    <Icon className="icon-inline" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </form>
          </div>

          <ResultTicket
            shortUrl={shortUrl}
            expiresAt={expiresAt}
            copied={copied}
            onCopy={handleCopy}
          />

          <DeveloperSignature />
        </div>

        <PortfolioPaperPeel />
      </main>

      <PaperToast visible={toast.visible} message={toast.message} onClose={closeToast} />
    </div>
  );
}
