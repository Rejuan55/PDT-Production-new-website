import React from 'react';
import { ArrowRight } from 'lucide-react';
import { MS_PROJECT } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

interface MsProjectSectionProps {
  onOpenMsSignup: () => void;
}

export const MsProjectSection: React.FC<MsProjectSectionProps> = ({
  onOpenMsSignup,
}) => {
  return (
    <section
      id="health"
      className="relative overflow-hidden bg-[#0D0C0B] text-[#F5EFE6]"
    >
      {/* Subtle warm ribbon glow matching the My Story cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 22% 50%, rgba(217, 107, 39, 0.16), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-9 sm:gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          {/* Book cover art */}
          <div className="md:col-span-5 flex justify-center">
            <div className="group w-full max-w-[260px] sm:max-w-[290px] md:max-w-[270px] lg:max-w-[340px]">
              <BookHardcover
                src={MS_PROJECT.cover}
                alt="My Story — A collection of life experiences from people with MS, caregivers and businesses"
                interactiveTilt
                maxTilt={8}
                onClick={onOpenMsSignup}
                className="shadow-[0_32px_72px_rgba(0,0,0,0.75)] ring-1 ring-[#D96B27]/25"
              />
            </div>
          </div>

          {/* Story copy */}
          <div className="md:col-span-7">
            <p className="mb-3 text-[13px] font-medium tracking-wide text-[#E68A4C]">
              {MS_PROJECT.kicker}
            </p>
            <h2 className="font-display text-[clamp(2.25rem,3.8vw,3.35rem)] font-semibold leading-[1.08] text-white">
              {MS_PROJECT.headline}
            </h2>

            <div className="mt-7 space-y-5 text-[15.5px] leading-[1.78] text-[#DED5C8]">
              <p>
                <strong className="font-semibold text-white">
                  {MS_PROJECT.paragraphs[0].strongLead}
                </strong>{' '}
                <span className="underline decoration-[#D96B27] underline-offset-4 text-white">
                  {MS_PROJECT.paragraphs[0].underlineLead}
                </span>{' '}
                {MS_PROJECT.paragraphs[0].body}
              </p>

              <p>
                <strong className="font-semibold text-white">
                  {MS_PROJECT.paragraphs[1].strongLead}
                </strong>{' '}
                {MS_PROJECT.paragraphs[1].body}
              </p>
            </div>

            <div className="mt-7 rounded-sm border border-[#D96B27]/25 bg-[#161311]/90 p-6">
              <p className="text-[14px] leading-[1.7] text-[#C9BFB1]">
                {MS_PROJECT.disclaimer}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenMsSignup}
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#D96B27] px-7 py-3.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#E77B38] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(217,107,39,0.32)] cursor-pointer whitespace-nowrap"
              >
                Sign Up to Share Your Story
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <span className="text-[13px] text-[#B3A89A]">
                Starting in Auckland · Supporting Auckland MS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
