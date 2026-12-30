import React from 'react';
import { BookOpen, Clock, Compass, ExternalLink, Play, Star } from 'lucide-react';
import { BookItem } from '../data/siteContent';
import { InteractiveTiltBook } from './InteractiveTiltBook';

interface FeaturedReleasesProps {
  sydney: BookItem;
  arrowtown: BookItem;
  onInspectBook: (book: BookItem) => void;
  onOpenSamplePdf: () => void;
  onOpenTrailer: () => void;
}

export const FeaturedReleases: React.FC<FeaturedReleasesProps> = ({
  sydney,
  arrowtown,
  onInspectBook,
  onOpenSamplePdf,
  onOpenTrailer,
}) => {
  return (
    <>
      {/* ================================================================
          SYDNEY — Seamless Full-Bleed Cinema Showcase
         ================================================================ */}
      <section className="relative overflow-hidden bg-[#08100E] text-[#F7F7F5]">
        {/* Full-bleed artwork pinned across the top-to-mid section, melting seamlessly into solid #08100E */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] sm:h-[620px] lg:h-[690px] overflow-hidden"
        >
          <img
            src="/images/bg-artwork-1.png"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[42%_22%] brightness-[1.03] contrast-[1.05]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#08100E]/75 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-full lg:w-[68%] bg-gradient-to-r from-[#08100E]/78 via-[#08100E]/42 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-[72%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(8,16,14,0) 0%, rgba(8,16,14,0.28) 32%, rgba(8,16,14,0.72) 64%, rgba(8,16,14,0.95) 85%, #08100E 100%)',
            }}
          />
        </div>

        {/* Content floating directly inside the atmospheric scene */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-6 lg:px-10 lg:pt-12 lg:pb-28">
          {/* Quiet top corner series markers */}
          <div className="flex items-center justify-between text-[12.5px] font-medium tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            <span className="text-[#F3E9D6]">The Time Detectives Club · Book II</span>
            <span className="hidden sm:inline text-[#E5C185] tabular-nums">
              Sydney, Australia · 1833
            </span>
          </div>

          {/* Single unified grid so synopsis sits tightly beneath the dossier with ZERO gap */}
          <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: 3D Floating hardcover + caption */}
            <div className="order-1 lg:col-span-4 flex flex-col items-center lg:items-start lg:pt-2">
              <div className="w-full max-w-[225px] sm:max-w-[290px] lg:max-w-[310px] book-sheen group">
                <InteractiveTiltBook
                  src="/images/book-7-sydney.png"
                  alt="Sydney — The Time Detectives Club hardcover"
                  maxTilt={10}
                  onClick={() => onInspectBook(sydney)}
                  imgClassName="rounded-sm shadow-[0_32px_80px_rgba(0,0,0,0.82)] ring-1 ring-white/15"
                />
              </div>
              <div className="mt-6 flex w-full max-w-[310px] flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 border-t border-white/12 pt-4 text-[13px] text-[#BFCBC5] tabular-nums">
                <span className="font-medium text-[#E5C185]">Pre-Order Open</span>
                <span aria-hidden="true">·</span>
                <span>Ages 9–14</span>
                <span aria-hidden="true">·</span>
                <span>NZ English</span>
              </div>
              <p className="mt-3 hidden lg:block max-w-[310px] text-[13.5px] leading-relaxed text-[#A3B1AA]">
                A fast-paced, magical time-travel adventure from Peter D. Tutty. Preview the
                opening chapters free or watch the official book trailer.
              </p>
            </div>

            {/* Right column: Title + Dossier + Synopsis + CTAs stacked tightly */}
            <div className="order-2 lg:col-span-8">
              <p className="mb-3 text-[13px] font-medium tracking-wide text-[#E5C185] drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                Latest Release · Pre-Order Available · {sydney.audience}
              </p>
              <h2 className="font-display text-[clamp(3.1rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                {sydney.title}
              </h2>
              <p className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] italic text-[#E1EAE5] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                {sydney.subtitle}
              </p>
              <p className="mt-4 max-w-2xl text-[17px] font-medium leading-relaxed text-[#E5C185] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                {sydney.tagline}
              </p>

              {/* Story dossier strip */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-white/14 py-4 sm:grid-cols-3 text-[13.5px]">
                <div className="flex items-center gap-2.5 text-[#E0EAE4]">
                  <Compass className="h-4 w-4 shrink-0 text-[#D4A056]" />
                  <span>Sydney, Australia</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#E0EAE4] tabular-nums">
                  <Clock className="h-4 w-4 shrink-0 text-[#D4A056]" />
                  <span>Timeline: 1833</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#E0EAE4]">
                  <BookOpen className="h-4 w-4 shrink-0 text-[#D4A056]" />
                  <span>Free PDF Excerpt Included</span>
                </div>
              </div>

              {/* Synopsis directly below dossier — ZERO vertical gap */}
              <div className="mt-7 space-y-4 text-[15.5px] leading-[1.76] text-[#D7E2DC] md:columns-2 md:gap-9">
                {sydney.description.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`break-inside-avoid ${idx === 0 ? 'editorial-dropcap' : ''}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-white/12 pt-7">
                <a
                  href={sydney.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#C88A3B] px-7 py-3.5 text-[14px] font-semibold text-[#0B1110] transition-all duration-200 hover:bg-[#DDA052] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(200,138,59,0.32)] whitespace-nowrap"
                >
                  Order on Amazon
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onOpenSamplePdf}
                  className="inline-flex items-center gap-2 rounded-sm border border-white/25 bg-white/5 px-6 py-3.5 text-[14px] font-medium text-white transition-all duration-200 hover:border-[#C88A3B] hover:bg-white/10 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 text-[#D4A056]" />
                  Read Sample PDF
                </button>

                <button
                  type="button"
                  onClick={onOpenTrailer}
                  className="editorial-link ml-1 inline-flex items-center gap-2 py-2 text-[14px] font-medium text-[#E4ECE7] hover:text-[#E5C185] whitespace-nowrap cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Trailer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle hairline gold seam between the two worlds */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#D4A056]/45 to-transparent bg-[#120D06]"
      />

      {/* ================================================================
          ARROWTOWN — Seamless Golden Dragon Cinema Showcase
         ================================================================ */}
      <section className="relative overflow-hidden bg-[#120D06] text-[#F7F7F5]">
        {/* Full-bleed golden dragon artwork fading silky-smoothly into #120D06 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[540px] sm:h-[640px] lg:h-[710px] overflow-hidden"
        >
          <img
            src="/images/book-cover-bg.png"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_24%] brightness-[1.03] contrast-[1.04]"
          />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#120D06]/72 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-full lg:w-[68%] bg-gradient-to-r from-[#120D06]/80 via-[#120D06]/42 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-[72%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(18,13,6,0) 0%, rgba(18,13,6,0.28) 30%, rgba(18,13,6,0.74) 62%, rgba(18,13,6,0.95) 84%, #120D06 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-10 pb-20 sm:px-6 lg:px-10 lg:pt-12 lg:pb-28">
          {/* Quiet top corner series markers */}
          <div className="flex items-center justify-between text-[12.5px] font-medium tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.88)]">
            <span className="text-[#F6EBD8]">The Time Detectives Club · Book I</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[#F3D192] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#F3D192] text-[#F3D192]" />
              {arrowtown.rating} · {arrowtown.ratingNote}
            </span>
          </div>

          {/* Single unified grid so synopsis sits tightly beneath the dossier with ZERO gap */}
          <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: Title + Dossier + Synopsis + CTAs stacked tightly */}
            <div className="order-2 lg:order-1 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#F2CB82] drop-shadow-[0_1px_6px_rgba(0,0,0,0.82)]">
                <span>Recent Book · Bestselling Debut</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star className="h-3.5 w-3.5 fill-[#F2CB82] text-[#F2CB82]" />
                  {arrowtown.rating} / 5 ({arrowtown.ratingNote})
                </span>
              </div>

              <h2 className="font-display text-[clamp(3.1rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.72)]">
                {arrowtown.title}
              </h2>
              <p className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2rem)] italic text-[#EFE3CE] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
                {arrowtown.subtitle}
              </p>

              {/* Story dossier strip */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#D4A056]/28 py-4 sm:grid-cols-3 text-[13.5px]">
                <div className="flex items-center gap-2.5 text-[#F1E6D4]">
                  <Compass className="h-4 w-4 shrink-0 text-[#E5B870]" />
                  <span>Arrowtown, New Zealand</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F1E6D4] tabular-nums">
                  <Clock className="h-4 w-4 shrink-0 text-[#E5B870]" />
                  <span>Gold Rush Era · 1866</span>
                </div>
                <div className="flex items-center gap-2.5 text-[#F1E6D4] tabular-nums">
                  <Star className="h-4 w-4 shrink-0 fill-[#E5B870] text-[#E5B870]" />
                  <span>37 Global Amazon Ratings</span>
                </div>
              </div>

              {/* Synopsis directly below dossier — ZERO vertical gap */}
              <div className="mt-7 space-y-4 text-[15.5px] leading-[1.76] text-[#EAE0CE] md:columns-2 md:gap-9">
                {arrowtown.description.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`break-inside-avoid ${idx === 0 ? 'editorial-dropcap' : ''}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5 border-t border-[#D4A056]/22 pt-7">
                <a
                  href={arrowtown.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#D4A056] px-7 py-3.5 text-[14px] font-semibold text-[#120D06] transition-all duration-200 hover:bg-[#E7BD77] hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(212,160,86,0.35)] whitespace-nowrap"
                >
                  Buy on Amazon Books
                  <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={() => onInspectBook(arrowtown)}
                  className="editorial-link py-2 text-[14px] font-medium text-[#F0E5D3] hover:text-white whitespace-nowrap cursor-pointer"
                >
                  View Book Details
                </button>
              </div>
            </div>

            {/* Right column: 3D Floating hardcover + caption */}
            <div className="order-1 lg:order-2 lg:col-span-4 flex flex-col items-center lg:items-end lg:pt-2">
              <div className="w-full max-w-[225px] sm:max-w-[290px] lg:max-w-[310px] book-sheen group">
                <InteractiveTiltBook
                  src="/images/book-4-cream.jpg"
                  alt="Arrowtown — The Time Detectives Club cover"
                  maxTilt={10}
                  onClick={() => onInspectBook(arrowtown)}
                  imgClassName="rounded-sm shadow-[0_32px_80px_rgba(0,0,0,0.85)] ring-1 ring-[#D4A056]/30"
                />
              </div>
              <div className="mt-6 flex w-full max-w-[310px] flex-wrap items-center justify-center lg:justify-end gap-x-3 gap-y-1 border-t border-[#D4A056]/22 pt-4 text-[13px] text-[#E3D4BC] tabular-nums">
                <span className="font-medium text-[#F2CB82]">Available Now</span>
                <span aria-hidden="true">·</span>
                <span>Ages 9–14</span>
                <span aria-hidden="true">·</span>
                <span>4.8 ★</span>
              </div>
              <p className="mt-3 hidden lg:block max-w-[310px] text-right text-[13.5px] leading-relaxed text-[#C2AF92]">
                The adventure that launched The Time Detectives Club—history, treasure, and a
                race through 1866 Arrowtown.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
