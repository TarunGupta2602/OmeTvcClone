'use client';

import { useEffect } from 'react';

/**
 * Adsterra Popunder for parvah.online
 * Loads once on the user's first interaction, then at most once every twelve hours.
 */
export default function AdsterraPopunder() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraPopunder) return;

    const STORAGE_KEY = 'parvah_popunder_last_trigger';
    const COOLDOWN = 12 * 60 * 60 * 1000;
    const initialize = () => {
      if (window.__parvahAdsterraPopunder) return;

      const lastTrigger = Number(localStorage.getItem(STORAGE_KEY));
      const cooldownRemaining = COOLDOWN - (Date.now() - lastTrigger);
      if (lastTrigger > 0 && cooldownRemaining > 0) {
        retryTimeout = window.setTimeout(initialize, cooldownRemaining);
        return;
      }

      window.__parvahAdsterraPopunder = true;
      localStorage.setItem(STORAGE_KEY, Date.now().toString());
      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = 'https://ahuramazda.org/1/e170b998166b796e22c620b5d3392de4';
      document.body.appendChild(script);
    };

    let retryTimeout;
    let observer;
    let interacted = false;
    const ageGatePending =
      localStorage.getItem('parvah_age_confirmed') !== 'true' ||
      document.querySelector('[data-age-gate]');

    const waitForInteraction = (event) => {
      if (interacted) return;
      if (
        event.target instanceof Element &&
        event.target.closest('.chat-lobby-cta, .chat-btn-next, .chat-btn-start')
      ) {
        return;
      }

      interacted = true;
      document.removeEventListener('pointerdown', waitForInteraction);
      document.removeEventListener('keydown', waitForInteraction);
      initialize();
    };

    if (ageGatePending) {
      observer = new MutationObserver(() => {
        if (
          localStorage.getItem('parvah_age_confirmed') === 'true' &&
          !document.querySelector('[data-age-gate]')
        ) {
          observer.disconnect();
          document.addEventListener('pointerdown', waitForInteraction);
          document.addEventListener('keydown', waitForInteraction);
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      document.addEventListener('pointerdown', waitForInteraction);
      document.addEventListener('keydown', waitForInteraction);
    }

    return () => {
      observer?.disconnect();
      window.clearTimeout(retryTimeout);
      document.removeEventListener('pointerdown', waitForInteraction);
      document.removeEventListener('keydown', waitForInteraction);
    };
  }, []);

  return null;
}
