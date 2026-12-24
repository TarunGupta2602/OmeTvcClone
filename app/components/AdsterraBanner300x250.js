'use client';

import { useEffect } from 'react';

const STORAGE_KEY = 'parvah_age_confirmed';
const SCRIPT_URL = 'https://brijmohan.org/22/d9590a3b53bdd10a108207dab544c29b';

export default function AdsterraBanner300x250() {
  useEffect(() => {
    if (typeof window === 'undefined' || window.__parvahAdsterraBanner300x250) return;

    const loadBanner = () => {
      if (window.__parvahAdsterraBanner300x250) return;
      window.__parvahAdsterraBanner300x250 = true;
      window.atOptions = {
        key: 'd9590a3b53bdd10a108207dab544c29b',
        format: 'iframe',
        height: 250,
        width: 300,
        params: {},
      };

      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = SCRIPT_URL;
      document
        .getElementById('container-d9590a3b53bdd10a108207dab544c29b')
        ?.appendChild(script);
    };

    if (localStorage.getItem(STORAGE_KEY) === 'true') {
      loadBanner();
      return undefined;
    }

    const observer = new MutationObserver(() => {
      if (localStorage.getItem(STORAGE_KEY) === 'true') {
        observer.disconnect();
        loadBanner();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="mx-auto w-full max-w-[300px]" aria-label="Sponsored">
      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        Sponsored
      </p>
      <div id="container-d9590a3b53bdd10a108207dab544c29b" className="min-h-[250px]" />
    </aside>
  );
}
