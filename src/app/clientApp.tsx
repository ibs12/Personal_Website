// ClientApp.tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Navbar from './navbar';
import Home from './home';
import Experience from './experience';
import ProjectTypeB from './projectTypeB';
import Contact from './contact';

// Reveals its children once they scroll into view, then stays visible.
function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? 'reveal-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

export default function ClientApp() {
  return (
    <div className="App min-h-screen bg-bg">
      <Navbar />
      <main>
        <Home />
        <Reveal>
          <ProjectTypeB />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </div>
  );
}
