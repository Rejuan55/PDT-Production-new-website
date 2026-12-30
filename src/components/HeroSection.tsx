import React, { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react';
import { BookItem, SITE_META } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

interface HeroSectionProps {
  books: BookItem[];
  onInspectBook: (book: BookItem) => void;
  onOpenTrailer: () => void;
  onOpenSamplePdf: () => void;
  onThemeChange?: (isLight: boolean) => void;
}

const MARQUEE_ITEMS = [
  'Sydney — The Time Detectives Club',
  'Arrowtown — 1866 Gold Rush Mystery',
  'This Mortal Star — Sci-Fi Comedy',
  'In Case Of Emergency — Jack Parson Series',
  'Aardvark is an Unusual Word — Short Stories',
  'Sounds Of Silence — Coming 2027',
  'Nova — Coming 2030',
];

interface SlidePalette {
  glassBg: string;
  glassBorder: string;
  dockBg: string;
  accent: string;
  halo: string;
  marqueeBg: string;
  ctaBg: string;
  ctaHover: string;
  ctaText: string;
}

const SLIDE_PALETTES: Record<string, SlidePalette> = {
  sydney: {
    glassBg: 'rgba(10, 34, 28, 0.54)',
    glassBorder: 'rgba(206, 238, 222, 0.22)',
    dockBg: 'rgba(10, 34, 28, 0.62)',
    accent: '#E8C589',
    halo: 'rgba(66, 174, 132, 0.28)',
    marqueeBg: 'rgba(9, 26, 22, 0.78)',
    ctaBg: '#D49A48',
    ctaHover: '#E4AE5E',
    ctaText: '#0B1713',
  },
  arrowtown: {
    glassBg: 'rgba(38, 24, 10, 0.54)',
    glassBorder: 'rgba(248, 212, 138, 0.28)',
    dockBg: 'rgba(38, 24, 10, 0.64)',
    accent: '#F6D48D',
    halo: 'rgba(232, 174, 68, 0.30)',
    marqueeBg: 'rgba(28, 17, 7, 0.80)',
    ctaBg: '#E2AC4F',
    ctaHover: '#F0BF69',
    ctaText: '#1A1106',
  },
  'this-mortal-star': {
    glassBg: 'rgba(10, 22, 44, 0.52)',
    glassBorder: 'rgba(182, 214, 255, 0.24)',
    dockBg: 'rgba(10, 22, 44, 0.62)',
    accent: '#F3CB82',
    halo: 'rgba(72, 148, 236, 0.30)',
    marqueeBg: 'rgba(7, 16, 32, 0.78)',
    ctaBg: '#D49A48',
    ctaHover: '#E4AE5E',
    ctaText: '#081222',
  },
  'in-case-of-emergency': {
    glassBg: 'rgba(16, 28, 40, 0.54)',
    glassBorder: 'rgba(206, 228, 246, 0.24)',
    dockBg: 'rgba(16, 28, 40, 0.64)',
    accent: '#F5C169',
    halo: 'rgba(228, 148, 56, 0.28)',
    marqueeBg: 'rgba(12, 20, 30, 0.80)',
    ctaBg: '#DFA148',
    ctaHover: '#EEB45D',
    ctaText: '#0E1721',
  },
  aardvark: {
    glassBg: 'rgba(16, 22, 34, 0.58)',
    glassBorder: 'rgba(218, 228, 248, 0.24)',
    dockBg: 'rgba(16, 22, 34, 0.66)',
    accent: '#F2C0D4',
    halo: 'rgba(176, 198, 236, 0.26)',
    marqueeBg: 'rgba(13, 18, 28, 0.82)',
    ctaBg: '#E4B172',
    ctaHover: '#F0C38A',
    ctaText: '#101520',
  },
  'sounds-of-silence': {
    glassBg: 'rgba(255, 249, 234, 0.72)',
    glassBorder: 'rgba(148, 102, 38, 0.22)',
    dockBg: 'rgba(255, 249, 234, 0.82)',
    accent: '#B82534',
    halo: 'rgba(216, 152, 62, 0.16)',
    marqueeBg: 'rgba(252, 243, 220, 0.88)',
    ctaBg: '#16223A',
    ctaHover: '#233352',
    ctaText: '#FFF8E9',
  },
  nova: {
    glassBg: 'rgba(30, 9, 20, 0.52)',
    glassBorder: 'rgba(255, 200, 182, 0.24)',
    dockBg: 'rgba(30, 9, 20, 0.62)',
    accent: '#F8CA7C',
    halo: 'rgba(218, 56, 86, 0.30)',
    marqueeBg: 'rgba(20, 6, 14, 0.80)',
    ctaBg: '#E2A24B',
    ctaHover: '#F0B663',
    ctaText: '#1A0810',
  },
};

const CYCLE_MS = 4600;

export const HeroSection: React.FC<HeroSectionProps> = ({
  books,
  onInspectBook,
  onOpenTrailer,
  onOpenSamplePdf,
  onThemeChange,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const currentBook = books[activeIndex] ?? books[0];
  const isLight = Boolean(currentBook.isLightBackground);
  const palette = SLIDE_PALETTES[currentBook.id] ?? SLIDE_PALETTES.sydney;

  useEffect(() => {
    onThemeChange?.(isLight);
  }, [isLight, onThemeChange]);

  useEffect(() => {
    if (paused || books.length <= 1) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % books.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [paused, books.length]);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + books.length) % books.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % books.length);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden min-h-[100svh] md:min-h-[clamp(560px,60vw,860px)] transition-colors duration-1000"
      style={{ backgroundColor: currentBook.bgBaseColor ?? '#0B1110' }}
    >
      {/* Text-free widescreen artwork at ~65–68% visibility with soft fadey shadow vignette */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {books.map((book, idx) => {
          const isActive = idx === activeIndex;
          const targetOpacity = book.isLightBackground ? 0.68 : 0.65;
          return (
            <div
              key={`bg-${book.id}`}
              aria-hidden="true"
              className="absolute inset-0 transition-opacity duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ opacity: isActive ? targetOpacity : 0 }}
            >
              {/* Soft edge-bleed duplicate ensures zero harsh letterbox bars on portrait/tall screens */}
              <img
                src={book.backgroundImage}
                alt=""
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-105 blur-xl opacity-55 sm:hidden"
              />
              {/* Main crisp artwork fitted cleanly to the viewport */}
              <img
                src={book.backgroundImage}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  objectPosition: book.bgPosition ?? '50% 45%',
                  transform: isActive ? 'scale(1)' : 'scale(1.025)',
                }}
              />
            </div>
          );
        })}

        {/* Fadey radial shadow vignette — softens outer edges & gives atmospheric depth without a flat black slab */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: isLight
              ? 'radial-gradient(ellipse 82% 76% at 54% 48%, rgba(255,246,226,0) 28%, rgba(226,204,162,0.48) 76%, rgba(168,140,98,0.58) 100%)'
              : 'radial-gradient(ellipse 80% 74% at 56% 46%, rgba(6,10,14,0) 22%, rgba(6,10,14,0.38) 68%, rgba(5,8,12,0.78) 100%)',
          }}
        />

        {/* Smooth top-to-bottom feathered fade grounding the navbar & bottom marquee */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: isLight
              ? 'linear-gradient(to bottom, rgba(255,248,230,0.74) 0%, rgba(255,248,230,0.08) 24%, rgba(255,248,230,0.08) 72%, rgba(242,226,192,0.72) 100%)'
              : 'linear-gradient(to bottom, rgba(6,10,14,0.68) 0%, rgba(6,10,14,0.08) 24%, rgba(6,10,14,0.14) 70%, rgba(6,10,14,0.82) 100%)',
          }}
        />
      </div>

      {/* Main split hero — exact desktop side-by-side layout on ALL iPads (md+) and larger screens */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-24 pb-10 sm:px-6 md:px-7 md:pt-24 md:pb-10 lg:px-10 lg:pt-28 lg:pb-12">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6 lg:gap-10">
          {/* Left typographic anchor inside a delicate palette-matched frosted glass panel */}
          <div className="md:col-span-7">
            <div
              className="rounded-lg border p-6 sm:p-7 md:p-6 lg:p-9 backdrop-blur-md shadow-[0_24px_64px_rgba(0,0,0,0.28)] transition-[background-color,border-color,color] duration-700"
              style={{
                backgroundColor: palette.glassBg,
                borderColor: palette.glassBorder,
              }}
            >
              <p
                className="mb-3 text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-semibold tracking-wide transition-colors duration-700"
                style={{ color: palette.accent }}
              >
                {SITE_META.heroKicker}
              </p>

              <h1
                className={`font-display text-[clamp(2.15rem,4.5vw,4.55rem)] font-semibold leading-[1.04] tracking-tight transition-colors duration-700 ${
                  isLight ? 'text-[#121B2E]' : 'text-white'
                }`}
              >
                Discover the World of{' '}
                <span
                  className="italic font-medium transition-colors duration-700"
                  style={{ color: palette.accent }}
                >
                  Peter D. Tutty
                </span>
              </h1>

              <p
                className={`mt-2.5 lg:mt-3 font-display text-[clamp(1.2rem,2.1vw,1.85rem)] font-medium transition-colors duration-700 ${
                  isLight ? 'text-[#28344B]' : 'text-[#EEF2F0]'
                }`}
              >
                {SITE_META.heroSubtitle}
              </p>

              <p
                className={`mt-3 lg:mt-3.5 max-w-xl text-[14.5px] lg:text-[16px] leading-relaxed transition-colors duration-700 ${
                  isLight ? 'text-[#2F3A4D]' : 'text-[#E3E9E6]'
                }`}
              >
                {SITE_META.heroLead}
              </p>

              {/* Primary & secondary actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#books"
                  className="group inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-sm px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: palette.ctaBg,
                    color: palette.ctaText,
                  }}
                >
                  Explore the Books
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenSamplePdf}
                  className={`inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-sm border px-5 sm:px-6 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-medium backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    isLight
                      ? 'border-[#16223A]/28 bg-white/60 text-[#141E30] hover:bg-white/85 hover:border-[#B82534]/50'
                      : 'border-white/30 bg-white/10 text-white hover:bg-white/18 hover:border-white/55'
                  }`}
                >
                  <BookOpen
                    className="h-4 w-4 transition-colors duration-700"
                    style={{ color: palette.accent }}
                  />
                  Read Sample
                </button>

                <button
                  type="button"
                  onClick={onOpenTrailer}
                  className={`editorial-link ml-1 inline-flex items-center gap-2 py-2 text-[13.5px] sm:text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isLight
                      ? 'text-[#1A2438] hover:text-[#B82534]'
                      : 'text-[#F2F5F3] hover:text-white'
                  }`}
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Book Trailer
                </button>
              </div>

              {/* Quiet unboxed metadata line */}
              <div
                className={`mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t pt-4 text-[12px] sm:text-[13px] tabular-nums transition-colors duration-700 ${
                  isLight
                    ? 'border-[#16223A]/14 text-[#344056]'
                    : 'border-white/18 text-[#DCE3DF]'
                }`}
              >
                <span>Latest Pre-Order: Sydney (1833)</span>
                <span aria-hidden="true">·</span>
                <span>4.5 / 5 Reader Rating</span>
                <span aria-hidden="true">·</span>
                <span>{books.length} Published &amp; Upcoming Works</span>
              </div>
            </div>
          </div>

          {/* Right cycling hardcover showcase + high-contrast frosted caption dock */}
          <div
            className="md:col-span-5 flex flex-col items-center md:items-end"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative w-full max-w-[235px] sm:max-w-[270px] md:max-w-[250px] lg:max-w-[320px]">
              {/* Soft color-matched halo behind book cover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-2xl transition-colors duration-1000"
                style={{ backgroundColor: palette.halo }}
              />

              {/* Stacked vanishing & appearing 3D hardcover book stage */}
              <div className="relative aspect-[2/3] w-full [perspective:1200px]">
                {books.map((book, idx) => {
                  const isActive = idx === activeIndex;
                  const isPrev =
                    idx === (activeIndex - 1 + books.length) % books.length;
                  return (
                    <div
                      key={book.id}
                      aria-hidden={!isActive}
                      className={`group absolute inset-0 transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? 'z-10 opacity-100 blur-0 pointer-events-auto'
                          : 'z-0 opacity-0 blur-[6px] pointer-events-none'
                      }`}
                      style={{
                        transform: isActive
                          ? 'translate3d(0, 0, 0) scale(1) rotateY(0deg)'
                          : isPrev
                          ? 'translate3d(-14px, -10px, -40px) scale(0.92) rotateY(14deg)'
                          : 'translate3d(14px, 12px, -40px) scale(1.04) rotateY(-12deg)',
                      }}
                    >
                      <BookHardcover
                        src={book.cover}
                        alt={`${book.displayTitle || book.title} by Peter D. Tutty`}
                        cropMockupMargin={book.cropMockupMargin}
                        interactiveTilt={isActive}
                        maxTilt={10}
                        onClick={() => onInspectBook(book)}
                        className="shadow-[0_28px_64px_rgba(0,0,0,0.48)]"
                      />
                    </div>
                  );
                })}
              </div>

              {/* High-contrast palette-matched frosted dock so the writing on the right is ALWAYS razor sharp */}
              <div
                className="relative z-10 mt-5 rounded-lg border px-4 py-3.5 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-[background-color,border-color,color] duration-700"
                style={{
                  backgroundColor: palette.dockBg,
                  borderColor: palette.glassBorder,
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      key={`title-${currentBook.id}`}
                      className={`font-semibold text-[15px] leading-snug truncate transition-colors duration-500 ${
                        isLight ? 'text-[#121B2E]' : 'text-white'
                      }`}
                    >
                      {currentBook.title}
                    </p>
                    <p
                      key={`sub-${currentBook.id}`}
                      className={`text-[12.5px] truncate transition-colors duration-500 ${
                        isLight ? 'text-[#39455B]' : 'text-[#E1E7E4]'
                      }`}
                    >
                      {currentBook.subtitle || currentBook.genre} · {currentBook.status}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onInspectBook(currentBook)}
                    className="editorial-link shrink-0 text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors duration-500"
                    style={{ color: palette.accent }}
                  >
                    View Details
                  </button>
                </div>

                {/* Progress selector bars + prev/next arrows */}
                <div className="mt-3 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous book"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      isLight
                        ? 'border-[#16223A]/20 bg-white/55 text-[#141E30] hover:border-[#B82534] hover:text-[#B82534]'
                        : 'border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20'
                    }`}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>

                  <div
                    className="flex flex-1 items-center gap-1.5"
                    role="tablist"
                    aria-label="Select featured book"
                  >
                    {books.map((book, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={book.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Show ${book.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className="group/bar flex-1 py-2 cursor-pointer focus-visible:outline-none"
                        >
                          <span
                            className={`block h-[2.5px] w-full rounded-full transition-all duration-500 ${
                              isActive
                                ? ''
                                : isLight
                                ? 'bg-[#16223A]/20 group-hover/bar:bg-[#16223A]/45'
                                : 'bg-white/30 group-hover/bar:bg-white/60'
                            }`}
                            style={isActive ? { backgroundColor: palette.accent } : undefined}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next book"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                      isLight
                        ? 'border-[#16223A]/20 bg-white/55 text-[#141E30] hover:border-[#B82534] hover:text-[#B82534]'
                        : 'border-white/25 bg-white/10 text-white hover:border-white hover:bg-white/20'
                    }`}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Adaptive frosted marquee divider */}
      <div
        className={`relative z-10 overflow-hidden border-y py-3 backdrop-blur-md transition-[background-color,border-color,color] duration-700 ${
          isLight ? 'border-[#16223A]/12 text-[#1F2A3F]' : 'border-white/14 text-[#E6ECE9]'
        }`}
        style={{ backgroundColor: palette.marqueeBg }}
      >
        <div className="animate-ticker flex items-center gap-10 text-[13px] font-medium tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" style={{ color: palette.accent }}>
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
