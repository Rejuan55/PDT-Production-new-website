import React, { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Clock, Star } from 'lucide-react';
import { BookCategory, BookItem } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

interface LibrarySectionProps {
  books: BookItem[];
  onInspectBook: (book: BookItem) => void;
}

const FILTER_TABS: { label: string; value: BookCategory }[] = [
  { label: 'All Books', value: 'All' },
  { label: 'Time Travel', value: 'Time Travel' },
  { label: 'Sci-Fi Comedy', value: 'Sci-Fi Comedy' },
  { label: 'Short Stories', value: 'Short Stories' },
  { label: 'Upcoming', value: 'Upcoming' },
];

export const LibrarySection: React.FC<LibrarySectionProps> = ({ books, onInspectBook }) => {
  const [activeCategory, setActiveCategory] = useState<BookCategory>('All');

  const filteredBooks = useMemo(() => {
    if (activeCategory === 'All') return books;
    return books.filter((book) => book.categories.includes(activeCategory));
  }, [books, activeCategory]);

  return (
    <section
      id="books"
      className="bg-editorial-linen relative overflow-hidden border-b border-[#141918]/10 text-[#141918] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-6 border-b border-[#141918]/12 pb-7 sm:pb-10 md:flex-row md:items-end md:justify-between md:gap-6 lg:gap-8">
          <div className="max-w-2xl">
            <p className="mb-2 text-[12px] sm:text-[13px] font-medium tracking-wide text-[#8A5312]">
              Latest Book Release · Complete Bibliography
            </p>
            <h2 className="font-display text-[clamp(2rem,3.9vw,3.55rem)] font-semibold leading-[1.08] text-[#141918]">
              Presenting the ever-growing collection of Peter D. Tutty
            </h2>
            <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#434D4A]">
              Choose from this outstanding collection of modern science fiction and fantasy novels
              from Peter D. Tutty. Don’t forget to bookmark this page to discover the ever-updating
              range of novels as they are published.
            </p>
          </div>

          {/* Interactive filter tabs — single scrollable row on mobile */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0">
            <div
              role="tablist"
              aria-label="Filter books by genre"
              className="inline-flex min-w-max items-center gap-1 rounded-full border border-[#141918]/12 bg-white/85 p-1 shadow-[0_6px_18px_rgba(15,23,21,0.05)] backdrop-blur-sm"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.value)}
                    className={`whitespace-nowrap shrink-0 rounded-full px-3.5 sm:px-4 py-2 text-[12.5px] sm:text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5312] ${
                      isActive
                        ? 'bg-[#141918] text-[#F7F7F5] shadow-[0_4px_12px_rgba(15,23,21,0.18)]'
                        : 'text-[#444E4B] hover:bg-black/5 hover:text-[#141918]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean borderless editorial bookstore grid: 2-col mobile, 3-col iPad portrait, 4-col iPad landscape/desktop */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 md:gap-x-7 lg:grid-cols-4 lg:gap-x-8">
          {filteredBooks.map((book) => {
            const isUpcoming =
              book.status === 'Coming 2027' || book.status === 'Coming 2030';
            return (
              <article key={book.id} className="group flex h-full flex-col">
                {/* Realistic 3D hardcover sitting directly on the clean backdrop */}
                <button
                  type="button"
                  onClick={() => onInspectBook(book)}
                  aria-label={`Inspect ${book.displayTitle || book.title}`}
                  className="block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5312] rounded-r-[6px] cursor-pointer"
                >
                  <BookHardcover
                    src={book.cover}
                    alt={`${book.title} book cover`}
                    cropMockupMargin={book.cropMockupMargin}
                    className="group-hover:-translate-y-2 group-hover:shadow-[0_24px_46px_-10px_rgba(12,18,16,0.44),0_8px_18px_-4px_rgba(12,18,16,0.2)]"
                  />
                </button>

                {/* Editorial metadata matching the reference screenshot */}
                <div className="mt-4 sm:mt-5 flex flex-1 flex-col">
                  <p className="text-[11px] sm:text-[12px] font-medium text-[#6B645A] line-clamp-1">
                    {book.kickerLabel}
                  </p>

                  <h3 className="mt-1 font-display text-[19px] sm:text-[23px] font-semibold leading-[1.15] text-[#141918] transition-colors group-hover:text-[#7A542E] line-clamp-2">
                    <button
                      type="button"
                      onClick={() => onInspectBook(book)}
                      className="text-left cursor-pointer focus-visible:outline-none"
                    >
                      {book.displayTitle || book.title}
                    </button>
                  </h3>

                  <p className="mt-2 hidden sm:line-clamp-3 text-[13.5px] leading-[1.58] text-[#555048]">
                    {book.shortBlurb}
                  </p>

                  {/* Bottom aligned status/rating + Synopsis + Action pill row */}
                  <div className="mt-auto pt-4 sm:pt-5">
                    <div className="flex items-center justify-between gap-2 pb-3 sm:pb-3.5 text-[12px] sm:text-[13px] tabular-nums">
                      {book.rating ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#141918]">
                          <Star className="h-3.5 w-3.5 fill-[#C88A3B] text-[#C88A3B]" />
                          {book.rating.toFixed(1)}
                          <span className="hidden sm:inline font-normal text-[#6B645A]">
                            / 5
                          </span>
                        </span>
                      ) : (
                        <span className="font-semibold text-[#7A542E] truncate">
                          {book.status}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onInspectBook(book)}
                        className="inline-flex items-center gap-1.5 font-medium text-[#4F4A43] transition-colors hover:text-[#141918] cursor-pointer shrink-0"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span className="hidden xs:inline sm:inline">Synopsis</span>
                      </button>
                    </div>

                    {/* Full-width pill CTA + circular quick-view icon button */}
                    <div className="flex items-center gap-2">
                      {book.amazonUrl ? (
                        <a
                          href={book.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex h-10 sm:h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-3 sm:px-5 text-[12px] sm:text-[13px] font-semibold tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                            book.isFeatured
                              ? 'bg-[#7A542E] hover:bg-[#664525] shadow-[0_8px_18px_rgba(122,84,46,0.25)]'
                              : 'bg-[#141918] hover:bg-[#2A3330] shadow-[0_8px_18px_rgba(20,25,24,0.16)]'
                          }`}
                        >
                          <span className="truncate">
                            {book.status === 'Pre-Order' ? 'Buy on Amazon' : 'Buy on Amazon'}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onInspectBook(book)}
                          className="inline-flex h-10 sm:h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#141918]/20 bg-[#ECEAE4] px-3 sm:px-5 text-[12px] sm:text-[13px] font-semibold text-[#3C3A36] transition-all duration-200 hover:bg-[#141918] hover:text-white hover:border-[#141918] cursor-pointer whitespace-nowrap"
                        >
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">Preview {isUpcoming ? book.status.replace('Coming ', '') : 'Book'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onInspectBook(book)}
                        aria-label={`Open full details for ${book.title}`}
                        className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#141918]/18 bg-white/75 text-[#141918] transition-all duration-200 hover:border-[#141918] hover:bg-[#141918] hover:text-white cursor-pointer"
                      >
                        <BookOpen className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
