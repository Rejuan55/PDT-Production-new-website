import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { SITE_META } from '../data/siteContent';

export const NewsletterContactSection: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setNewsletterEmail('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }
    setContactSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    form.subject || 'Inquiry from Author Website'
  )}&body=${encodeURIComponent(
    `From: ${form.firstName} ${form.lastName} (${form.email})\n\n${form.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101312] text-[#F7F7F5]"
    >
      {/* Atmospheric full-bleed book reading background from repo */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/reading-a-book.jpg"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-24"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0E1211]/92 via-[#101312]/86 to-[#090C0B]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-32">
        {/* Newsletter Band */}
        <div className="mb-14 sm:mb-20 border-b border-white/12 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="mb-3 text-[13px] font-medium tracking-wide text-[#D4A056]">
                Reader Dispatches
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-[1.08] text-white">
                Sign Up for The Newsletters for Updates on Writing, Tour, and More
              </h2>
            </div>

            <div className="md:col-span-6">
              {newsletterStatus === 'success' ? (
                <div className="flex items-start gap-3 rounded-sm border border-[#C88A3B]/45 bg-[#18201E]/90 p-5 text-[#E5EAE7]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D4A056]" />
                  <div>
                    <p className="font-semibold text-white">
                      You’re on the list!
                    </p>
                    <p className="mt-1 text-[14px] text-[#C6CEC9]">
                      Thank you for subscribing for writing updates, new releases, and upcoming events from Peter D. Tutty.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col gap-3 sm:flex-row"
                  noValidate
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterStatus === 'error') setNewsletterStatus('idle');
                    }}
                    placeholder="Enter your email address"
                    className="h-13 flex-1 rounded-sm border border-white/20 bg-white/8 px-4 text-[14.5px] text-white placeholder:text-[#A3ADA7] backdrop-blur-sm transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/40"
                    required
                  />
                  <button
                    type="submit"
                    className="h-13 shrink-0 rounded-sm bg-[#C88A3B] px-7 text-[14px] font-semibold text-[#0B1110] transition-all duration-200 hover:bg-[#D99D4E] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              {newsletterStatus === 'error' && (
                <p className="mt-2.5 text-[13px] text-[#F1A37B]" role="alert">
                  Please enter a valid email address.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Contact Section (full content from Contact Page/index.html) */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          <div className="md:col-span-5">
            <p className="mb-3 text-[13px] font-medium tracking-wide text-[#D4A056]">
              Get In Touch
            </p>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3.15rem)] font-semibold leading-[1.08] text-white">
              Have a Question? Contact Us
            </h2>
            <p className="mt-5 text-[15px] lg:text-[15.5px] leading-[1.72] text-[#CED5D1]">
              Contact us directly with any queries, business offers, movie deals or television
              series suggestions. Messages directed at Peter D. Tutty directly can be left through
              this form as well.
            </p>

            <div className="mt-9 border-t border-white/12 pt-7">
              <p className="text-[12.5px] font-medium tracking-wide text-[#9AA6A0]">
                Direct Email
              </p>
              <a
                href={`mailto:${SITE_META.email}`}
                className="editorial-link mt-2 inline-flex items-center gap-2.5 text-[16px] lg:text-[17px] font-medium text-[#E5C185] hover:text-white"
              >
                <Mail className="h-4 w-4" />
                {SITE_META.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-sm border border-white/12 bg-[#141918]/88 p-5 backdrop-blur-md sm:p-9">
              {contactSubmitted ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4A056]" />
                  <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#CFD6D2]">
                    Thank you, {form.firstName}. Your message has been prepared. Click below to
                    send it directly via your email client, or send another note.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#C88A3B] px-6 py-3 text-[14px] font-semibold text-[#0B1110] transition-colors hover:bg-[#D99D4E]"
                    >
                      <Mail className="h-4 w-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setContactSubmitted(false);
                        setForm({
                          firstName: '',
                          lastName: '',
                          email: '',
                          subject: '',
                          message: '',
                        });
                      }}
                      className="editorial-link text-[14px] text-[#DCE2DF] hover:text-white cursor-pointer"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-first"
                        className="mb-1.5 block text-[13px] font-medium text-[#D0D7D3]"
                      >
                        First Name *
                      </label>
                      <input
                        id="contact-first"
                        type="text"
                        required
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className="h-12 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14.5px] text-white placeholder:text-[#8E9993] transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/35"
                        placeholder="Jane"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-last"
                        className="mb-1.5 block text-[13px] font-medium text-[#D0D7D3]"
                      >
                        Last Name *
                      </label>
                      <input
                        id="contact-last"
                        type="text"
                        required
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className="h-12 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14.5px] text-white placeholder:text-[#8E9993] transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/35"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-[13px] font-medium text-[#D0D7D3]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="h-12 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14.5px] text-white placeholder:text-[#8E9993] transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/35"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block text-[13px] font-medium text-[#D0D7D3]"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="h-12 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14.5px] text-white placeholder:text-[#8E9993] transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/35"
                        placeholder="Reader note, media inquiry, or rights"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-[13px] font-medium text-[#D0D7D3]"
                    >
                      Comments / Questions *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-sm border border-white/18 bg-white/6 px-3.5 py-3 text-[14.5px] text-white placeholder:text-[#8E9993] transition-colors focus:border-[#C88A3B] focus:outline-none focus:ring-2 focus:ring-[#C88A3B]/35"
                      placeholder="Write your message for Peter D. Tutty..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2.5 rounded-sm bg-[#C88A3B] px-7 py-3.5 text-[14px] font-semibold text-[#0B1110] transition-all duration-200 hover:bg-[#D99D4E] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    Send Message
                    <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
