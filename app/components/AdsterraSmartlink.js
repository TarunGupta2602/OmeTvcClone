'use client';

import { useEffect, useState } from 'react';

const SMARTLINK_URL = 'https://asiaso.org/4/21cdaddde629d944fa248872c3071fda';
const STORAGE_KEY = 'parvah_smartlink_last_trigger';
const COOLDOWN = 5 * 60 * 1000;

/**
 * Shows an optional Adsterra offer after explicit chat actions.
 * Shows once every 5 minutes per user for maximum earning.
 */
export default function AdsterraSmartlink() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target instanceof Element ? event.target.closest('button, a') : null;
      if (!target) return;

      const isChatAction =
        target.classList.contains('chat-lobby-cta') ||
        target.classList.contains('chat-btn-next') ||
        target.classList.contains('chat-btn-start') ||
        target.classList.contains('chat-btn-stop') ||
        target.tagName === 'A' && target.href.includes('/chat');

      if (!isChatAction) return;

      const lastTrigger = Number(localStorage.getItem(STORAGE_KEY));
      if (lastTrigger > 0 && Date.now() - lastTrigger < COOLDOWN) return;

      localStorage.setItem(STORAGE_KEY, Date.now().toString());
      setVisible(true);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (!visible) return null;

  return (
    <aside
      aria-label="Sponsored offer"
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[80] w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:bottom-6 sm:right-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-slate-900">Sponsored offer</p>
          <p className="mt-1 text-sm text-slate-600">
            Optional advertiser link. It opens in a new tab.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss sponsored offer"
          className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          Dismiss
        </button>
      </div>
      <a
        href={SMARTLINK_URL}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="mt-3 inline-flex rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white no-underline hover:bg-teal-800"
      >
        View offer
      </a>
    </aside>
  );
}
