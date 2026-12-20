'use client';

import { useEffect } from 'react';

/**
 * Adsterra Popunder for parvah.online
 * Triggers on first click, then once per hour per user
 */
export default function AdsterraPopunder() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraPopunder) return;

    const initialize = () => {
      if (window.__parvahAdsterraPopunder) return;
      window.__parvahAdsterraPopunder = true;

      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = 'https://ahuramazda.org/1/e170b998166b796e22c620b5d3392de4';
      document.body.appendChild(script);

      const handleClick = () => {
        const STORAGE_KEY = 'parvah_popunder_last_trigger';
        const ONE_HOUR = 60 * 60 * 1000;

        const lastTrigger = localStorage.getItem(STORAGE_KEY);
        const now = Date.now();

        if (!lastTrigger || now - parseInt(lastTrigger) > ONE_HOUR) {
          localStorage.setItem(STORAGE_KEY, now.toString());
          console.log('Popunder triggered');
        }
      };

      document.addEventListener('click', handleClick);
      cleanupClick = () => document.removeEventListener('click', handleClick);
    };

    let cleanupClick = () => {};
    let observer;
    const ageGatePending =
      localStorage.getItem('parvah_age_confirmed') !== 'true' ||
      document.querySelector('[data-age-gate]');
    if (ageGatePending) {
      observer = new MutationObserver(() => {
        if (
          localStorage.getItem('parvah_age_confirmed') === 'true' &&
          !document.querySelector('[data-age-gate]')
        ) {
          observer.disconnect();
          initialize();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      initialize();
    }

    return () => {
      observer?.disconnect();
      cleanupClick();
    };
  }, []);

  return null;
}
