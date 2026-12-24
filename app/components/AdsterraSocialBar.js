'use client';

import { useEffect } from 'react';

/**
 * Adsterra Social Bar for parvah.online
 */
export default function AdsterraSocialBar() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraSocialBar) return;
    if (!window.matchMedia('(max-width: 767px)').matches) return;

    const loadSocialBar = () => {
      if (window.__parvahAdsterraSocialBar) return;
      window.__parvahAdsterraSocialBar = true;
      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = 'https://brijmohan.org/14/6a0eaf48169031e093bf3376bf7b0c33';
      document.body.appendChild(script);
    };

    if (localStorage.getItem('parvah_age_confirmed') === 'true') {
      loadSocialBar();
      return undefined;
    }

    const observer = new MutationObserver(() => {
      if (localStorage.getItem('parvah_age_confirmed') === 'true') {
        observer.disconnect();
        loadSocialBar();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
