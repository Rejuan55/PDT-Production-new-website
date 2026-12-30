import React from 'react';
import { ExternalLink, Quote } from 'lucide-react';
import { BookItem } from '../data/siteContent';
import { InteractiveTiltBook } from './InteractiveTiltBook';

interface SpotlightAndUpcomingProps {
  spotlightBook: BookItem;
  upcomingBook: BookItem;
  onInspectBook: (book: BookItem) => void;
}

export const SpotlightAndUpcoming: React.FC<SpotlightAndUpcomingProps> = ({
  spotlightBook,
  upcomingBook,
  onInspectBook,
}) => {
  return (
    <>
      {/* Featured! Spotlight Title of the Month */}
      <section
        id="spotlight"
        className="relative overflow-hidden bg-[#0E141B] text-[#F7F7F5]"
      >
        {/* Subtle cosmic radial light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 78% 45%, rgba(62, 108, 158, 0.22), transparent 65%), radial-gradient(ellipse 45% 45% at 15% 80%, rgba(200, 138, 59, 0.08), transparent 60%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial copy */}
            <div className="lg:col-span-7">
              <p className="mb-3 text-[13px] font-medium tracking-wide text-[#D4A056]">
                Featured · Spotlight Titles of the Month
              </p>
              <h2 className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.06] text-white">
                {spotlightBook.title}
              </h2>
              <p className="mt-2 text-[14px] text-[#9FB0C2]">
                {spotlightBook.series} · {spotlightBook.genre}
              </p>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.72] text-[#CBD4DE]">
                {spotlightBook.description.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Peter's authentic 1-star quote — clean hairline card, no thick left bar */}
              {spotlightBook.authorNote && (
                <figure className="mt-8 rounded-sm border border-white/12 bg-white/[0.03] p-6 backdrop-blur-sm">
                  <Quote
                    aria-hidden="true"
                    className="mb-3 h-5 w-5 text-[#D4A056]/80"
                  />
                  <blockquote className="font-display text-[21px] italic leading-relaxed text-[#F2F5F8]">
                    “{spotlightBook.authorNote}”
                  </blockquote>
                  <figcaption className="mt-3 text-[13px] text-[#9FB0C2]">
                    — Peter D. Tutty
                  </figcaption>
                </figure>
              )}

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href={spotlightBook.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#C88A3B] px-6 py-3.5 text-[14px] font-semibold text-[#0B1110] transition-all duration-200 hover:bg-[#D99D4E] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  Explore More
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onInspectBook(spotlightBook)}
                  className="editorial-link py-2 text-[14px] font-medium text-[#DCE4EC] hover:text-white cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </div>

            {/* Book display stage */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[260px] sm:max-w-[340px] overflow-hidden rounded-sm bg-[#F8F8F6] p-2 shadow-[0_32px_70px_rgba(0,0,0,0.5)]">
                <InteractiveTiltBook
                  src={spotlightBook.cover}
                  alt="This Mortal Star by Peter D. Tutty"
                  maxTilt={8}
                  glare={false}
                  onClick={() => onInspectBook(spotlightBook)}
                  imgClassName="mix-blend-multiply scale-[1.24]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Horizon — Currently Underway */}
      <section className="relative overflow-hidden bg-[#121615] text-[#F7F7F5]">
        {/* Atmospheric bookshop background from repo */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/bookshop-bg.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-18"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E1312]/96 via-[#121615]/90 to-[#0E1312]/94"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Dual layered artwork */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 items-center gap-3.5 sm:gap-5">
                <div className="col-span-7 overflow-hidden rounded-sm bg-[#F8F8F6] p-1.5 sm:p-2 shadow-[0_24px_56px_rgba(0,0,0,0.48)] transition-transform duration-300 hover:-translate-y-1.5">
                  <InteractiveTiltBook
                    src="/images/book-6.jpg"
                    alt="The Time Detectives Club returning adventure artwork"
                    maxTilt={7}
                    glare={false}
                    onClick={() => onInspectBook(upcomingBook)}
                    imgClassName="mix-blend-multiply scale-[1.24]"
                  />
                </div>
                <div className="col-span-5 -mt-6 sm:-mt-8 overflow-hidden rounded-sm bg-[#F8F8F6] p-1.5 sm:p-2 shadow-[0_24px_56px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1.5">
                  <InteractiveTiltBook
                    src="/images/book-5.jpg"
                    alt="Sounds Of Silence cover"
                    maxTilt={7}
                    glare={false}
                    onClick={() => onInspectBook(upcomingBook)}
                    imgClassName="mix-blend-multiply scale-[1.24]"
                  />
                </div>
              </div>
            </div>

            {/* Editorial announcement */}
            <div className="lg:col-span-6">
              <p className="mb-3 text-[13px] font-medium tracking-wide text-[#D4A056]">
                Latest · Currently Underway · Experience the Journey
              </p>
              <h2 className="font-display text-[clamp(2.3rem,3.8vw,3.4rem)] font-semibold leading-[1.08] text-white">
                {upcomingBook.title}
              </h2>
              <p className="mt-2 text-[14px] text-[#B8C2BD] tabular-nums">
                Coming in 2027 · {upcomingBook.genre}
              </p>
              <p className="mt-6 text-[16px] leading-[1.75] text-[#D7DDD9]">
                The Time Detectives Club returns, whisked away to an unrecognizable Sydney. As
                they unravel the mystery of time tampering from 1833 to the present, they must
                navigate history to save their future.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/12 pt-6">
                <button
                  type="button"
                  onClick={() => onInspectBook(upcomingBook)}
                  className="group inline-flex items-center gap-2 rounded-sm border border-[#C88A3B]/80 px-6 py-3 text-[14px] font-medium text-[#E5C185] transition-all duration-200 hover:bg-[#C88A3B] hover:text-[#0B1110] cursor-pointer"
                >
                  Preview Upcoming Novel
                </button>
                <span className="text-[13px] text-[#9AA6A0] tabular-nums">
                  Coming 2027 · Follow newsletter for launch updates
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
