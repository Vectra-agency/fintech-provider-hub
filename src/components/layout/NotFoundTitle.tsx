'use client';

import { useEffect } from 'react';

/**
 * 404 is one static page for every language. Next re-applies the metadata (EN) title after hydration,
 * so on /ru/…, /zh/…, /es/… keep that language's title by watching <title>.
 */
export function NotFoundTitle({ titles }: { titles: Record<string, string> }) {
  useEffect(() => {
    const code = /^\/([a-z]{2})(\/|$)/.exec(window.location.pathname)?.[1];
    const title = code ? titles[code] : undefined;
    if (!title) return;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const mo = new MutationObserver(apply);
    mo.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => mo.disconnect();
  }, [titles]);
  return null;
}
