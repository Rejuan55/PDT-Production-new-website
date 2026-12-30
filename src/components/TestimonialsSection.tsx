import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteContent';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-editorial-linen relative overflow-hidden text-[#141918] py-16 sm:py-24 lg:py-32">
      {/* Ultra-tasteful faint desk library texture for warmth & depth */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/books-desk.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.07] mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Top split: Editorial title + Sculptural Obsidian Rating Card */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[#141918]/14 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-3 text-[13px] font-medium tracking-wide text-[#8A5312]">
              Testimonials · Reader Voices
            </p>
            <h2 className="font-display text-[clamp(2.35rem,3.8vw,3.45rem)] font-semibold leading-[1.06] text-[#141918]">
              Hear from our satisfied readers about Peter D. Tutty’s unforgettable storytelling.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="inline-flex w-full max-w-xs items-center justify-between gap-6 rounded-sm border border-[#C88A3B]/35 bg-[#121917] px-7 py-6 text-[#F7F7F5] shadow-[0_20px_44px_rgba(15,23,21,0.18)]">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-semibold text-white tabular-nums">
                    4.5
                  </span>
                  <span className="text-lg text-[#B8C4BE] tabular-nums">/ 5</span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#CFC8BA]">
                  Average Reader Rating
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-0.5" aria-label="4.5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${
                        n <= 4
                          ? 'fill-[#E5C185] text-[#E5C185]'
                          : 'fill-[#E5C185]/45 text-[#E5C185]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11.5px] text-[#9EA9A3]">Verified Reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-column luxury reader quote plates */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="group relative flex h-full flex-col justify-between rounded-sm border border-[#141918]/12 bg-white/95 p-6 sm:p-8 shadow-[0_14px_38px_rgba(15,23,21,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C88A3B]/75 hover:bg-white hover:shadow-[0_28px_56px_rgba(15,23,21,0.12)]"
            >
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#C88A3B] text-[#C88A3B]"
                      />
                    ))}
                  </div>
                  <Quote
                    aria-hidden="true"
                    className="h-6 w-6 text-[#C88A3B]/45 transition-colors duration-300 group-hover:text-[#8A5312]"
                  />
                </div>
                <blockquote className="font-display text-[23px] leading-[1.45] text-[#141918]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-8 flex items-center gap-4 border-t border-[#141918]/12 pt-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="h-13 w-13 rounded-full object-cover object-top ring-2 ring-[#C88A3B]/35 transition-transform duration-300 group-hover:scale-105 group-hover:ring-[#8A5312]"
                />
                <div>
                  <p className="text-[15px] font-semibold text-[#141918]">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] text-[#5C6663]">
                    Verified Reader · {item.location}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
