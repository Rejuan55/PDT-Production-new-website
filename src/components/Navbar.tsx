import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteContent';

interface NavbarProps {
  onOpenNewsletter: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenNewsletter }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1110]/92 backdrop-blur-md border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-[#0B1110]/80 via-[#0B1110]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-semibold tracking-wide text-[#F7F7F5] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] rounded-sm"
        >
          {SITE_META.brand}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#E7E9E6]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-link whitespace-nowrap shrink-0 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] rounded-sm"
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
            className="whitespace-nowrap shrink-0 rounded-sm border border-[#C88A3B]/80 bg-[#C88A3B] px-5 py-2 text-[13px] font-semibold tracking-wide text-[#0B1110] transition-all duration-200 hover:bg-[#D99D4E] hover:border-[#D99D4E] hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F7F5] cursor-pointer"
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
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#C88A3B] hover:text-[#C88A3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B]"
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
