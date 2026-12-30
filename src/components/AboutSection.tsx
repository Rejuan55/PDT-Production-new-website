import React from 'react';
import { ArrowRight, Feather } from 'lucide-react';
import { WHY_CHOOSE_ITEMS, WRITING_PILLARS } from '../data/siteContent';

const AUTHOR_HIGHLIGHTS = [
  { value: '7', label: 'Published & Upcoming Works' },
  { value: '4.5 / 5', label: 'Average Reader Rating' },
  { value: '3+', label: 'Distinct Literary Genres' },
  { value: 'NZ', label: 'Auckland, New Zealand' },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-editorial-linen relative overflow-hidden text-[#141918] border-y border-[#141918]/10"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
        {/* Top split: Offset-framed Portrait & Story */}
        <div className="grid grid-cols-1 items-stretch gap-9 sm:gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          {/* Portrait frame with architectural gold offset */}
          <div className="md:col-span-5">
            <div className="relative h-full">
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 rounded-sm border border-[#8A5312]/35"
              />
              <div className="group relative h-full overflow-hidden rounded-sm bg-[#1A201E] shadow-[0_28px_64px_rgba(15,23,21,0.16)]">
                <img
                  src="/images/peter-d-tutty.jpg"
                  alt="Portrait of New Zealand author Peter D. Tutty"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[320px] sm:min-h-[420px] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B1110]/85 via-[#0B1110]/35 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 text-[#F7F7F5]">
                  <div>
                    <p className="font-display text-3xl font-semibold leading-none">
                      Peter D. Tutty
                    </p>
                    <p className="mt-1.5 text-[13px] tracking-wide text-[#E5C185]">
                      Novelist · Poet · Storyteller · Auckland, NZ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial bio */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <p className="mb-3 text-[13px] font-medium tracking-wide text-[#8A5312]">
              About the Author
            </p>
            <h2 className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-[1.06] tracking-tight text-[#141918]">
              About Peter D. Tutty
            </h2>

            <div className="mt-6 space-y-5 text-[16px] leading-[1.76] text-[#353F3C]">
              <p>
                From a young age, Peter D. Tutty has been captivated by the art of storytelling.
                Whether crafting poignant poetry or weaving intricate short stories, Peter’s
                passion for connecting emotionally with his audience has always been at the
                forefront of his writing.
              </p>
              <p>
                Embracing the expansive realms of science fiction and fantasy, Peter’s recent
                novels showcase his leap into elaborate narratives, where he explores the cosmos
                on the back of a time-traveling dragon, revealing the limitless potential of his
                vivid imagination.
              </p>
            </div>

            {/* Subtle editorial pull-quote accent */}
            <div className="mt-8 flex items-start gap-4 border-y border-[#141918]/14 py-5">
              <Feather className="mt-1 h-5 w-5 shrink-0 text-[#8A5312]" aria-hidden="true" />
              <p className="font-display text-[22px] italic leading-snug text-[#1D2623]">
                “Where history and fantasy collide, every page opens a doorway to somewhere
                unexpected.”
              </p>
            </div>

            {/* Compact stats ledger */}
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {AUTHOR_HIGHLIGHTS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold text-[#141918] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#535E5B]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <a
                href="#books"
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#141918] px-7 py-3.5 text-[14px] font-semibold tracking-wide text-[#F7F7F5] shadow-[0_10px_24px_rgba(15,23,21,0.14)] transition-all duration-200 hover:bg-[#8A5312] hover:-translate-y-0.5 whitespace-nowrap"
              >
                Check Books
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Sculptural 3-column Writing Pillars row */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {WRITING_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-sm border border-[#141918]/12 bg-white/90 p-5 sm:p-7 shadow-[0_10px_30px_rgba(15,23,21,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C88A3B]/70 hover:bg-white hover:shadow-[0_24px_48px_rgba(15,23,21,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#141918]/10 pb-4">
                  <span className="font-display text-3xl font-semibold text-[#8A5312] tabular-nums">
                    {pillar.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 bg-[#C88A3B]/60 transition-all duration-300 group-hover:w-16"
                  />
                </div>
                <h3 className="mt-5 font-display text-[25px] font-semibold leading-snug text-[#141918]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#4B5553]">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Peter's Books? — Contrast Monograph Anchor */}
        <div className="mt-20 overflow-hidden rounded-sm border border-[#141918]/12 bg-[#111917] text-[#F7F7F5] shadow-[0_28px_68px_rgba(15,23,21,0.16)]">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Dark intro panel with subtle gold ambient light */}
            <div
              className="md:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-11 border-b md:border-b-0 md:border-r border-white/10"
              style={{
                background:
                  'radial-gradient(ellipse 80% 70% at 15% 15%, rgba(200, 138, 59, 0.16), transparent 65%)',
              }}
            >
              <div>
                <p className="mb-3 text-[13px] font-medium tracking-wide text-[#E5C185]">
                  Craft &amp; Philosophy
                </p>
                <h2 className="font-display text-[clamp(2rem,3.1vw,2.85rem)] font-semibold leading-[1.08] text-white">
                  Why Choose Peter’s Books?
                </h2>
                <p className="mt-5 text-[15px] leading-[1.72] text-[#CFD8D4]">
                  Peter’s novels are gateways to worlds where history and fantasy collide,
                  offering new discoveries with every page turned. His works stand out for their
                  unique blend of narrative innovation, engaging characters, and genre diversity.
                </p>
              </div>
            </div>

            {/* Paired refined cards */}
            <div className="md:col-span-7 grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="group flex flex-col justify-between p-8 sm:p-11 transition-colors duration-300 hover:bg-white/[0.03]"
                >
                  <div>
                    <span className="font-display text-xl font-semibold text-[#D4A056] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <h3 className="mt-4 font-display text-[27px] font-semibold leading-snug text-white transition-colors group-hover:text-[#E5C185]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[14.5px] leading-[1.74] text-[#C6D0CB]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
