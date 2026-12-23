'use client';

import React, { useEffect, useRef, useState } from 'react';

// Progressive enhancement only. Content is rendered fully visible on the server
// and never has its opacity touched, so it shows without JS, in full-page
// captures and for crawlers. With JS and motion allowed, sections that start
// below the fold get a small upward settle as they scroll in.
export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'static' | 'pending' | 'shown'>('static');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setState('pending');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cls = state === 'pending' ? 'reveal-pending' : state === 'shown' ? 'reveal-shown' : '';
  return (
    <div ref={ref} className={cls || undefined}>
      {children}
    </div>
  );
}
