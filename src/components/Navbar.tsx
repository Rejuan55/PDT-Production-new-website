import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteContent';

interface NavbarProps {
  onOpenNewsletter: () => void;
  lightHero?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenNewsletter,
  lightHero = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useLight = lightHero && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B1110]/92 backdrop-blur-md border-b border-white/10 py-3.5'
          : useLight
          ? 'bg-gradient-to-b from-[#FFF8E6]/88 via-[#FFF8E6]/52 to-transparent py-5'
          : 'bg-gradient-to-b from-[#0B1110]/55 via-[#0B1110]/20 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className={`font-display text-2xl font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-500 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] rounded-sm ${
            useLight ? 'text-[#141E32]' : 'text-[#F7F7F5]'
          }`}
        >
          {SITE_META.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-8 text-[14px] font-medium transition-colors duration-500 ${
            useLight ? 'text-[#1E2A40]' : 'text-[#F0F2F0]'
          }`}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`editorial-link whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] rounded-sm ${
                useLight ? 'hover:text-[#B82534]' : 'hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenNewsletter}
            className={`whitespace-nowrap shrink-0 rounded-sm border px-5 py-2 text-[13px] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 cursor-pointer ${
              useLight
                ? 'border-[#16223A] bg-[#16223A] text-[#FFF8E9] hover:bg-[#233352] hover:border-[#233352] focus-visible:ring-[#16223A]'
                : 'border-[#C88A3B]/80 bg-[#C88A3B] text-[#0B1110] hover:bg-[#D99D4E] hover:border-[#D99D4E] focus-visible:ring-[#F7F7F5]'
            }`}
          >
            Join Readers
          </button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className={`md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] ${
            useLight
              ? 'border-[#16223A]/25 text-[#141E32] hover:border-[#B82534] hover:text-[#B82534]'
              : 'border-white/25 text-[#F7F7F5] hover:border-[#C88A3B] hover:text-[#C88A3B]'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1110]/98 backdrop-blur-lg">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-6 py-5 gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#E7E9E6] border-b border-white/8 transition-colors hover:text-[#C88A3B]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenNewsletter();
              }}
              className="mt-4 w-full rounded-sm bg-[#C88A3B] px-5 py-3 text-sm font-semibold text-[#0B1110] transition-colors hover:bg-[#D99D4E]"
            >
              Join Readers
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
