'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // Subtle border/shadow once the page is scrolled (like apple.com).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in the viewport band.
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen ? 'border-b border-line' : 'border-b border-transparent'
      }`}
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      }}
    >
      <nav
        className="mx-auto flex h-14 max-w-content items-center justify-between px-5 sm:px-8"
        aria-label="Primary"
      >
        <a
          href="#about"
          onClick={handleNavClick}
          className="text-[15px] font-semibold tracking-tight text-primary transition-opacity hover:opacity-70"
        >
          Ibrahim Allahbuksh
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  activeSection === item.id
                    ? 'text-primary'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface-2 md:hidden"
        >
          <span className="relative block h-3.5 w-[18px]" aria-hidden>
            <span
              className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${
                menuOpen ? 'top-1.5 rotate-45' : 'top-0.5'
              }`}
            />
            <span
              className={`absolute left-0 top-1.5 block h-px w-full bg-current transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 block h-px w-full bg-current transition-all duration-300 ${
                menuOpen ? 'top-1.5 -rotate-45' : 'top-[11px]'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu sheet */}
      <div
        className={`overflow-hidden md:hidden ${
          menuOpen ? 'max-h-72' : 'max-h-0'
        } transition-[max-height] duration-300 ease-apple`}
      >
        <ul className="space-y-1 px-5 pb-5 pt-1">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`block rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-surface-2 text-primary'
                    : 'text-secondary hover:bg-surface-2 hover:text-primary'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
