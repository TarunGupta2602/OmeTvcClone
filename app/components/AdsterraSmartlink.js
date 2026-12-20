'use client';

import { useEffect } from 'react';

/**
 * Adsterra Smartlink for parvah.online
 * Triggers on specific buttons (Next, Start, Stop, Report, Block)
 * Once per hour per user
 */
export default function AdsterraSmartlink() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraSmartlink) return;

    const initialize = () => {
      if (window.__parvahAdsterraSmartlink) return;
      window.__parvahAdsterraSmartlink = true;

      const script = document.createElement('script');
      script.src = 'https://asiaso.org/4/21cdaddde629d944fa248872c3071fda';
      document.body.appendChild(script);

      const handleClick = (e) => {
        const STORAGE_KEY = 'parvah_smartlink_last_trigger';
        const ONE_HOUR = 60 * 60 * 1000;

        const lastTrigger = localStorage.getItem(STORAGE_KEY);
        const now = Date.now();

        if (!lastTrigger || now - parseInt(lastTrigger) > ONE_HOUR) {
          const target = e.target.closest('button');
          if (!target) return;

          const isTargetButton =
            target.classList.contains('chat-btn-next') ||
            target.classList.contains('chat-btn-start') ||
            target.classList.contains('chat-btn-stop') ||
            target.classList.contains('chat-icon-btn-danger') ||
            target.closest('.chat-icon-btn-danger');

          if (isTargetButton) {
            const smartlinkUrl = 'https://asiaso.org/4/21cdaddde629d944fa248872c3071fda';
            window.open(smartlinkUrl, '_blank');

            localStorage.setItem(STORAGE_KEY, now.toString());
            console.log('Smartlink triggered');
          }
        }
      }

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
