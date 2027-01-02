'use client';

import { useEffect } from 'react';

/**
 * Adsterra Social Bar for parvah.online
 * Loads on page load.
 */
export default function SocialBar() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahSocialBar) return;

    window.__parvahSocialBar = true;
    const script = document.createElement('script');
    script.dataset.cfasync = 'false';
    script.src = 'https://brijmohan.org/14/6a0eaf48169031e093bf3376bf7b0c33';
    document.body.appendChild(script);
  }, []);

  return null;
}
