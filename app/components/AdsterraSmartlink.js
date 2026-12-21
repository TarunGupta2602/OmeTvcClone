'use client';

import { useEffect } from 'react';

/**
 * Adsterra Smartlink for parvah.online
 * Triggers on age confirmation and specific chat buttons
 * Once every three hours per user
 */
export default function AdsterraSmartlink() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const loadSmartlinkScript = () => {
      if (window.__parvahAdsterraSmartlink) return;
      window.__parvahAdsterraSmartlink = true;
      const script = document.createElement('script');
      script.src = 'https://asiaso.org/4/21cdaddde629d944fa248872c3071fda';
      document.body.appendChild(script);
    };

    const handleClick = (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      const isTargetButton =
        target.classList.contains('age-gate-continue') ||
        target.classList.contains('chat-btn-next') ||
        target.classList.contains('chat-btn-start') ||
        target.classList.contains('chat-btn-stop') ||
        target.classList.contains('chat-icon-btn-danger') ||
        target.closest('.chat-icon-btn-danger');
      if (!isTargetButton) return;

      const STORAGE_KEY = 'parvah_smartlink_last_trigger';
      const COOLDOWN = 3 * 60 * 60 * 1000;
      const lastTrigger = localStorage.getItem(STORAGE_KEY);
      const lastTriggerAt = Number(lastTrigger);
      const now = Date.now();

      if (!lastTrigger || !Number.isFinite(lastTriggerAt) || now - lastTriggerAt >= COOLDOWN) {
        window.open('https://asiaso.org/4/21cdaddde629d944fa248872c3071fda', '_blank');
        localStorage.setItem(STORAGE_KEY, now.toString());
        console.log('Smartlink triggered');
      }
    };

    document.addEventListener('click', handleClick);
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
          loadSmartlinkScript();
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });
    } else {
      loadSmartlinkScript();
    }

    return () => {
      observer?.disconnect();
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
}
