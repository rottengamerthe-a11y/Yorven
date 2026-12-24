import React, { useState, useEffect } from 'react';
import { getAnalyticsConsentState, setAnalyticsConsent } from '../../services/analytics';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [currentConsent, setCurrentConsent] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let interactedTimer = 0;
    let shown = false;

    const revealIfUnset = () => {
      if (shown) return;
      try {
        if (getAnalyticsConsentState() === null) {
          shown = true;
          setVisible(true);
        }
      } catch {
        // Ignore storage errors
      }
    };

    try {
      const state = getAnalyticsConsentState();
      setCurrentConsent(state);
      if (state === null) {
        const onScroll = () => {
          if (window.scrollY > 140) {
            revealIfUnset();
            window.removeEventListener('scroll', onScroll);
          }
        };
        const onFirstInteract = () => {
          interactedTimer = window.setTimeout(revealIfUnset, 1200);
          window.removeEventListener('pointerdown', onFirstInteract);
          window.removeEventListener('keydown', onFirstInteract);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('pointerdown', onFirstInteract, { passive: true });
        window.addEventListener('keydown', onFirstInteract, { passive: true });
      }
    } catch {
      // Ignore storage errors
    }

    const handleConsentChange = (e) => {
      setCurrentConsent(e.detail?.status || null);
    };

    const handleOpenPreferences = () => {
      shown = true;
      setVisible(true);
    };

    window.addEventListener('yorven_consent_change', handleConsentChange);
    window.addEventListener('yorven_open_cookie_preferences', handleOpenPreferences);

    return () => {
      window.clearTimeout(interactedTimer);
      window.removeEventListener('yorven_consent_change', handleConsentChange);
      window.removeEventListener('yorven_open_cookie_preferences', handleOpenPreferences);
    };
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    setAnalyticsConsent('granted');
    setVisible(false);
  };

  const handleDecline = () => {
    setAnalyticsConsent('denied');
    setVisible(false);
  };

  return (
    <div
      className="cookie-banner-wrap"
      role="region"
      aria-label="Cookie and Privacy Choices"
    >
      <div className="cookie-banner-copy">
        <span>
          We only load analytics if you accept.{' '}
          <a href="/cookies" className="cookie-banner-link">Cookie Policy</a>
        </span>
        {currentConsent && (
          <span className="cookie-banner-status">
            Current preference: <strong>{currentConsent.toUpperCase()}</strong>
          </span>
        )}
      </div>
      <div className="cookie-banner-actions">
        <button
          type="button"
          onClick={handleDecline}
          className="cookie-btn-decline"
        >
          {currentConsent === 'granted' ? 'Withdraw' : 'Decline'}
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="cookie-btn-accept"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
