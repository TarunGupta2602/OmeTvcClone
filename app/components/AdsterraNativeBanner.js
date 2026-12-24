'use client';

import { useEffect } from 'react';

/**
 * Adsterra Native Banner for parvah.online
 */
export default function AdsterraNativeBanner() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraNativeBanner) return;

    const loadBanner = () => {
      if (window.__parvahAdsterraNativeBanner) return;
      window.__parvahAdsterraNativeBanner = true;
      const script = document.createElement('script');
      script.async = true;
      script.fetchPriority = 'high';
      script.dataset.cfasync = 'false';
      script.src = 'https://brijmohan.org/21/8e9118693176419a5825d08eeb5ea088';
      document.body.appendChild(script);
    };

    if (localStorage.getItem('parvah_age_confirmed') === 'true') {
      loadBanner();
      return undefined;
    }

    const observer = new MutationObserver(() => {
      if (localStorage.getItem('parvah_age_confirmed') === 'true') {
        observer.disconnect();
        loadBanner();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="w-full" aria-label="Sponsored">
      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        Sponsored
      </p>
      <div
        id="container-8e9118693176419a5825d08eeb5ea088"
        className="w-full min-h-[250px] sm:min-h-[100px]"
        style={{ contain: 'layout' }}
      />
    </aside>
  );
}
