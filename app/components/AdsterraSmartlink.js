'use client';

import { useEffect } from 'react';

const SMARTLINK_URL = 'https://asiaso.org/4/21cdaddde629d944fa248872c3071fda';
const STORAGE_KEY = 'parvah_smartlink_last_trigger';
const COOLDOWN = 15 * 60 * 1000;

/**
 * Adsterra Smartlink for explicit chat actions.
 * Opens once every 15 minutes per user and only after age confirmation.
 */
export default function AdsterraSmartlink() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleClick = (event) => {
      if (localStorage.getItem('parvah_age_confirmed') !== 'true') return;

      const target = event.target.closest('button');
      if (!target) return;

      const isChatAction =
        target.classList.contains('chat-lobby-cta') ||
        target.classList.contains('chat-btn-next') ||
        target.classList.contains('chat-btn-start');

      if (!isChatAction) return;

      const lastTrigger = Number(localStorage.getItem(STORAGE_KEY));
      if (lastTrigger > 0 && Date.now() - lastTrigger < COOLDOWN) return;

      localStorage.setItem(STORAGE_KEY, Date.now().toString());
      window.open(SMARTLINK_URL, '_blank', 'noopener,noreferrer');
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}
