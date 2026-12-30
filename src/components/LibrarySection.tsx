import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { BookCategory, BookItem } from '../data/siteContent';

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
      className="bg-editorial-gallery relative overflow-hidden border-b border-[#141918]/10 text-[#141918] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-6 border-b border-[#141918]/14 pb-7 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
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
              className="inline-flex min-w-max items-center gap-1 rounded-sm border border-[#141918]/12 bg-white/80 p-1 shadow-[0_6px_18px_rgba(15,23,21,0.06)] backdrop-blur-sm"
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
                    className={`whitespace-nowrap shrink-0 rounded-sm px-3 sm:px-3.5 py-2 text-[12.5px] sm:text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5312] ${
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

        {/* 2-column mobile shelf -> 3-col tablet -> 4-col desktop */}
        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:grid-cols-4">
          {filteredBooks.map((book) => {
            const isUpcoming =
              book.status === 'Coming 2027' || book.status === 'Coming 2030';
            return (
              <article
                key={book.id}
                onClick={() => onInspectBook(book)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectBook(book);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${book.title}`}
                className="group flex h-full flex-col cursor-pointer overflow-hidden rounded-sm border border-[#141918]/12 bg-white shadow-[0_8px_24px_rgba(15,23,21,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#C88A3B]/80 hover:shadow-[0_24px_48px_rgba(15,23,21,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A5312]"
              >
                {/* Warm museum plinth stage — scaled cleanly to eliminate baked-in white margins */}
                <div
                  className="book-sheen relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden p-1.5 sm:p-2"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 42%, #ffffff 0%, #f6f4ee 65%, #ebe7dc 100%)',
                  }}
                >
                  <img
                    src={book.cover}
                    alt={`${book.title} book cover`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain mix-blend-multiply scale-[1.28] sm:scale-[1.32] transition-transform duration-500 ease-out group-hover:scale-[1.38]"
                  />

                  {/* Slide-up obsidian action bar on desktop hover */}
                  <div className="pointer-events-none hidden sm:flex absolute inset-x-0 bottom-0 translate-y-full items-center justify-between bg-[#0E1513]/94 px-4 py-3 text-[12.5px] font-medium text-[#F7F7F5] transition-transform duration-300 ease-out group-hover:translate-y-0">
                    <span>{isUpcoming ? 'Preview Upcoming Title' : 'View Book Details'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E5C185]" />
                  </div>
                </div>

                {/* Compact crisp metadata footer */}
                <div className="flex flex-1 flex-col justify-between border-t border-[#141918]/8 bg-white p-3.5 sm:p-5">
                  <div>
                    <p className="text-[10.5px] sm:text-[12px] font-medium leading-tight text-[#8A5312] line-clamp-1">
                      {book.genre}
                    </p>
                    <h3 className="mt-1 sm:mt-1.5 font-display text-[17.5px] sm:text-[23px] font-semibold leading-[1.18] text-[#141918] transition-colors group-hover:text-[#8A5312] line-clamp-2">
                      {book.title}
                    </h3>
                    {book.subtitle && (
                      <p className="mt-0.5 hidden sm:block text-[13px] text-[#5C6663] line-clamp-1">
                        {book.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 sm:mt-5 flex items-center justify-between gap-2 border-t border-[#141918]/10 pt-2.5 sm:pt-3.5 text-[11.5px] sm:text-[12.5px] tabular-nums">
                    {book.rating ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#141918]">
                        <Star className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-[#C88A3B] text-[#C88A3B]" />
                        {book.rating.toFixed(1)}
                      </span>
                    ) : (
                      <span className="font-semibold text-[#8A5312] truncate">
                        {book.status}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-0.5 sm:gap-1 font-medium text-[#4B5553] transition-colors group-hover:text-[#141918] shrink-0">
                      {book.amazonUrl ? 'Amazon' : 'Soon'}
                      <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </span>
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
