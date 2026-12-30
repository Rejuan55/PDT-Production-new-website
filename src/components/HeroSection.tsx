import React from 'react';
import { BookOpen, ArrowDownRight, Play } from 'lucide-react';
import { BookItem, SITE_META } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

interface HeroSectionProps {
  sydneyBook: BookItem;
  onInspectBook: (book: BookItem) => void;
  onOpenTrailer: () => void;
  onOpenSamplePdf: () => void;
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

export const HeroSection: React.FC<HeroSectionProps> = ({
  sydneyBook,
  onInspectBook,
  onOpenTrailer,
  onOpenSamplePdf,
}) => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0B1110] text-[#F7F7F5]"
    >
      {/* Atmospheric full-bleed artwork from the repository */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/bg-artwork-1.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-50 animate-slow-drift"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1110]/95 via-[#0B1110]/78 to-[#0B1110]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1110] via-transparent to-[#0B1110]/60"
        />
      </div>

      {/* Main split hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-24 pb-12 sm:px-6 lg:px-10 lg:pt-32 lg:pb-16">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left typographic anchor */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-[12px] sm:text-[13px] font-medium tracking-wide text-[#D4A056]">
              {SITE_META.heroKicker}
            </p>
            <h1 className="font-display text-[clamp(2.55rem,5.4vw,4.9rem)] font-semibold leading-[1.05] tracking-tight text-white">
              Discover the World of{' '}
              <span className="italic font-medium text-[#E5C185]">Peter D. Tutty</span>
            </h1>
            <p className="mt-3.5 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-medium text-[#DCE2DF]">
              {SITE_META.heroSubtitle}
            </p>
            <p className="mt-4 max-w-xl text-[15px] sm:text-[16px] leading-relaxed text-[#C6CEC9]">
              {SITE_META.heroLead}
            </p>

            {/* Primary & secondary actions */}
            <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#books"
                className="group inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-sm bg-[#C88A3B] px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-semibold tracking-wide text-[#0B1110] transition-all duration-200 hover:bg-[#D99D4E] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(200,138,59,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                Explore the Books
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenSamplePdf}
                className="inline-flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-5 sm:px-6 py-3 sm:py-3.5 text-[13.5px] sm:text-[14px] font-medium text-[#F7F7F5] backdrop-blur-sm transition-all duration-200 hover:border-[#C88A3B] hover:bg-white/10 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A3B] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[#D4A056]" />
                Read Sample
              </button>

              <button
                type="button"
                onClick={onOpenTrailer}
                className="editorial-link ml-1 inline-flex items-center gap-2 py-2 text-[13.5px] sm:text-[14px] font-medium text-[#E5E8E5] transition-colors hover:text-[#E5C185] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Book Trailer
              </button>
            </div>

            {/* Quiet unboxed metadata line */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/12 pt-5 text-[12px] sm:text-[13px] text-[#AEB8B2] tabular-nums">
              <span>Latest Pre-Order: Sydney (1833)</span>
              <span aria-hidden="true">·</span>
              <span>4.5 / 5 Reader Rating</span>
              <span aria-hidden="true">·</span>
              <span>7 Published &amp; Upcoming Works</span>
            </div>
          </div>

          {/* Right flagship book showcase */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="group relative w-full max-w-[235px] sm:max-w-[310px] lg:max-w-[335px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[#C88A3B]/15 blur-3xl"
              />
              <BookHardcover
                src={sydneyBook.cover}
                alt="Sydney — The Time Detectives Club by Peter D. Tutty"
                interactiveTilt
                maxTilt={10}
                onClick={() => onInspectBook(sydneyBook)}
                className="shadow-[0_32px_68px_rgba(0,0,0,0.72)]"
              />
              <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-3.5 text-[13px]">
                <div>
                  <p className="font-medium text-white">Sydney</p>
                  <p className="text-[#AEB8B2]">The Time Detectives Club</p>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectBook(sydneyBook)}
                  className="editorial-link text-[#D4A056] hover:text-[#E5C185] font-medium whitespace-nowrap cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle editorial marquee divider */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-[#080C0B]/80 py-3.5 backdrop-blur-sm">
        <div className="animate-ticker flex items-center gap-10 text-[13px] tracking-wide text-[#C4CCC7]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#C88A3B]">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
