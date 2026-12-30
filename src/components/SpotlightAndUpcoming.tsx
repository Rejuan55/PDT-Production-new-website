import React from 'react';
import { ExternalLink, Quote } from 'lucide-react';
import { BookItem } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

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
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={spotlightBook.backgroundImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.66] brightness-[0.94] contrast-[1.04]"
            style={{ objectPosition: spotlightBook.bgPosition ?? '50% 45%' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 76% at 64% 48%, rgba(7,16,32,0) 24%, rgba(7,16,32,0.5) 75%, rgba(6,12,24,0.82) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(7,16,32,0.84) 0%, rgba(7,16,32,0.60) 48%, rgba(7,16,32,0.22) 82%, rgba(7,16,32,0.38) 100%)',
            }}
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
            {/* Editorial copy */}
            <div className="md:col-span-7">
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

            {/* Clean borderless 3D hardcover book display */}
            <div className="md:col-span-5 flex justify-center">
              <div className="group w-full max-w-[260px] sm:max-w-[320px]">
                <BookHardcover
                  src={spotlightBook.cover}
                  alt="This Mortal Star by Peter D. Tutty"
                  interactiveTilt
                  maxTilt={9}
                  onClick={() => onInspectBook(spotlightBook)}
                  className="shadow-[0_36px_80px_rgba(0,0,0,0.68)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Horizon — Warm Cream Musical Showcase with soft 68% artwork & feathered vignette */}
      <section className="relative overflow-hidden bg-[#FFF6E2] text-[#141D30]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={upcomingBook.backgroundImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-[0.68]"
            style={{ objectPosition: upcomingBook.bgPosition ?? '50% 50%' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 84% 78% at 50% 50%, rgba(255,246,226,0) 30%, rgba(232,212,174,0.42) 78%, rgba(196,170,126,0.52) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
            {/* Single clean borderless hardcover for Sounds Of Silence */}
            <div className="md:col-span-5 flex justify-center">
              <div className="group w-full max-w-[260px] sm:max-w-[290px] md:max-w-[260px] lg:max-w-[310px]">
                <BookHardcover
                  src={upcomingBook.cover}
                  alt="Sounds Of Silence by Peter D. Tutty"
                  interactiveTilt
                  maxTilt={9}
                  onClick={() => onInspectBook(upcomingBook)}
                  className="shadow-[0_28px_64px_rgba(20,29,48,0.28)]"
                />
              </div>
            </div>

            {/* Crisp editorial announcement framed gently for effortless contrast */}
            <div className="md:col-span-7">
              <div className="rounded-lg border border-[#8E662B]/18 bg-[#FFF9EC]/82 p-7 sm:p-9 backdrop-blur-sm shadow-[0_18px_48px_rgba(110,76,28,0.08)]">
                <p className="mb-3 text-[13px] font-semibold tracking-wide text-[#B82534]">
                  Latest · Currently Underway · Experience the Journey
                </p>
                <h2 className="font-display text-[clamp(2.3rem,3.8vw,3.4rem)] font-semibold leading-[1.08] text-[#141E32]">
                  {upcomingBook.title}
                </h2>
                <p className="mt-2 text-[14px] font-medium text-[#465166] tabular-nums">
                  Coming in 2027 · {upcomingBook.genre}
                </p>
                <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-[#283244]">
                  The Time Detectives Club returns, whisked away to an unrecognizable Sydney. As
                  they unravel the mystery of time tampering from 1833 to the present, they must
                  navigate history to save their future.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#141E32]/12 pt-6">
                  <button
                    type="button"
                    onClick={() => onInspectBook(upcomingBook)}
                    className="group inline-flex items-center gap-2 rounded-sm bg-[#16223A] px-6 py-3 text-[14px] font-semibold text-[#FFF8E9] transition-all duration-200 hover:bg-[#B82534] hover:-translate-y-0.5 cursor-pointer"
                  >
                    Preview Upcoming Novel
                  </button>
                  <span className="text-[13px] text-[#465166] tabular-nums">
                    Coming 2027 · Follow newsletter for launch updates
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
