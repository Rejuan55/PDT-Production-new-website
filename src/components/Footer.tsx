import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, SITE_META, SOCIAL_LINKS } from '../data/siteContent';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[#090C0B] text-[#C8D0CC]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="font-display text-3xl font-semibold tracking-wide text-white"
            >
              {SITE_META.brand}
            </a>
            <p className="mt-4 max-w-xs text-[14.5px] leading-relaxed text-[#A6B0AA]">
              {SITE_META.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h3 className="font-display text-lg font-semibold text-white">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#home" className="editorial-link hover:text-[#E5C185] transition-colors">
                  Home
                </a>
              </li>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="editorial-link hover:text-[#E5C185] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-white">Contact Info</h3>
            <div className="mt-4 space-y-2.5 text-[14px]">
              <p className="text-[#94A099]">Email</p>
              <a
                href={`mailto:${SITE_META.email}`}
                className="editorial-link text-[#E5C185] hover:text-white transition-colors"
              >
                {SITE_META.email}
              </a>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-white">Follow Peter</h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-[14px]">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-[#E5C185] transition-colors"
                  >
                    <span>{social.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[13px] text-[#8E9993] sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_META.copyright}</p>
          <p>
            Website Developed By{' '}
            <a
              href={SITE_META.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C8D0CC] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#E5C185]"
            >
              {SITE_META.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
