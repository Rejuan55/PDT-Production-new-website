import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Play,
  Star,
  X,
} from 'lucide-react';
import { BookItem, MS_PROJECT, SITE_META } from '../data/siteContent';
import { BookHardcover } from './BookHardcover';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  maxWidth?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  maxWidth = 'max-w-4xl',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060807]/82 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`animate-modal-in relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-sm border border-white/15 bg-[#121716] text-[#F7F7F5] shadow-[0_32px_90px_rgba(0,0,0,0.7)]`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 bg-[#0B1110]/85 text-[#E5EAE7] transition-colors hover:border-[#C88A3B] hover:text-[#C88A3B] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
};

interface BookDetailModalProps {
  book: BookItem | null;
  onClose: () => void;
  onOpenSamplePdf: () => void;
  onOpenTrailer: () => void;
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onOpenSamplePdf,
  onOpenTrailer,
}) => {
  if (!book) return null;
  return (
    <ModalShell open={Boolean(book)} onClose={onClose} title={book.title}>
      <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 md:grid-cols-12">
        <div className="md:col-span-5 flex items-center justify-center py-2">
          <div className="group w-full max-w-[260px] sm:max-w-[300px]">
            <BookHardcover
              src={book.cover}
              alt={`${book.title} book cover`}
              cropMockupMargin={book.cropMockupMargin}
              interactiveTilt
              maxTilt={8}
              className="shadow-[0_28px_64px_rgba(0,0,0,0.68)]"
            />
          </div>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between pr-2">
          <div>
            <p className="text-[12.5px] font-medium tracking-wide text-[#D4A056]">
              {book.genre}
              {book.series ? ` · ${book.series}` : ''}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold leading-tight text-white">
              {book.title}
            </h2>
            {book.subtitle && (
              <p className="mt-1 font-display text-xl italic text-[#CFD6D2]">
                {book.subtitle}
              </p>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px] text-[#B4BEB8] tabular-nums">
              <span>{book.status}</span>
              {book.rating && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#E5C185]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {book.rating.toFixed(1)}
                    {book.ratingNote ? ` (${book.ratingNote})` : ''}
                  </span>
                </>
              )}
              {book.audience && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{book.audience}</span>
                </>
              )}
            </div>

            {book.tagline && (
              <p className="mt-5 font-medium text-[#E5C185]">{book.tagline}</p>
            )}

            <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.72] text-[#CFD6D2]">
              {book.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {book.authorNote && (
              <blockquote className="mt-5 rounded-sm border border-white/10 bg-white/4 p-4 font-display text-lg italic text-[#EAEFE9]">
                “{book.authorNote}” — Peter D. Tutty
              </blockquote>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/12 pt-6">
            {book.amazonUrl && (
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C88A3B] px-6 py-3 text-[13.5px] font-semibold text-[#0B1110] transition-colors hover:bg-[#D99D4E]"
              >
                {book.status === 'Pre-Order' ? 'Order on Amazon' : 'Buy on Amazon'}
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {book.samplePdfUrl && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSamplePdf();
                }}
                className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:border-[#C88A3B] cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-[#D4A056]" />
                Read Sample PDF
              </button>
            )}
            {book.trailerUrl && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTrailer();
                }}
                className="inline-flex items-center gap-2 px-3 py-3 text-[13.5px] font-medium text-[#DCE2DF] transition-colors hover:text-[#E5C185] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Watch Trailer
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

export const SamplePdfModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => (
  <ModalShell open={open} onClose={onClose} title="Sydney Sample PDF" maxWidth="max-w-5xl">
    <div className="p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 pr-12">
        <div>
          <p className="text-[12.5px] font-medium text-[#D4A056]">Free Sample Excerpt</p>
          <h2 className="font-display text-3xl font-semibold text-white">
            Sydney — The Time Detectives Club
          </h2>
        </div>
        <a
          href={SITE_META.samplePdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          download="Sydney-Sample-Peter-D-Tutty.pdf"
          className="inline-flex items-center gap-2 rounded-sm bg-[#C88A3B] px-5 py-2.5 text-[13px] font-semibold text-[#0B1110] transition-colors hover:bg-[#D99D4E]"
        >
          <Download className="h-4 w-4" />
          Download PDF
        </a>
      </div>
      <div className="h-[68vh] w-full overflow-hidden rounded-sm border border-white/15 bg-white">
        <iframe
          title="Sydney — Sample PDF"
          src={SITE_META.samplePdfUrl}
          className="h-full w-full"
        />
      </div>
    </div>
  </ModalShell>
);

export const TrailerModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => (
  <ModalShell open={open} onClose={onClose} title="Book Trailer Video" maxWidth="max-w-4xl">
    <div className="p-6 sm:p-8">
      <div className="mb-5 pr-12">
        <p className="text-[12.5px] font-medium text-[#D4A056]">Book Trailer</p>
        <h2 className="font-display text-3xl font-semibold text-white">
          Sydney — The Time Detectives Club
        </h2>
      </div>
      <div className="relative aspect-video w-full overflow-hidden rounded-sm border border-white/15 bg-black">
        <iframe
          title="Peter D. Tutty Book Trailer"
          src={SITE_META.wistiaTrailerUrl}
          allow="autoplay; fullscreen"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
    </div>
  </ModalShell>
);

export const MsSignupModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Auckland, New Zealand');
  const [role, setRole] = useState('Person living with MS');
  const [storyNote, setStoryNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell open={open} onClose={onClose} title="MS Story Sign-Up" maxWidth="max-w-xl">
      <div className="p-6 sm:p-9">
        <p className="text-[12.5px] font-medium text-[#E68A4C]">
          {MS_PROJECT.kicker}
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-white">
          Share Your Story
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-[#C9BFB1]">
          Sign up to receive the straightforward contributor questionnaire for{' '}
          <em className="text-white">My Story</em>.
        </p>

        {submitted ? (
          <div className="mt-6 rounded-sm border border-[#D96B27]/40 bg-[#1B1612] p-6 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#E68A4C]" />
            <p className="mt-3 font-display text-2xl font-semibold text-white">
              Thank You for Stepping Forward
            </p>
            <p className="mt-2 text-[14px] text-[#CFC5B7]">
              We’ve recorded your interest, {name}. You can also email your story or questions directly to{' '}
              <a
                href={`mailto:${SITE_META.email}?subject=MS%20My%20Story%20Contributor`}
                className="underline text-[#E68A4C]"
              >
                {SITE_META.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-6 rounded-sm bg-[#D96B27] px-6 py-2.5 text-[13.5px] font-semibold text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-[13px] text-[#D8CFC2]">Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14px] text-white focus:border-[#D96B27] focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="mb-1 block text-[13px] text-[#D8CFC2]">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14px] text-white focus:border-[#D96B27] focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[13px] text-[#D8CFC2]">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="h-11 w-full rounded-sm border border-white/18 bg-white/6 px-3.5 text-[14px] text-white focus:border-[#D96B27] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[13px] text-[#D8CFC2]">Connection to MS</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="h-11 w-full rounded-sm border border-white/18 bg-[#181D1C] px-3 text-[14px] text-white focus:border-[#D96B27] focus:outline-none"
                >
                  <option value="Person living with MS">Person living with MS</option>
                  <option value="Caregiver / Family">Caregiver / Family</option>
                  <option value="Business / Supporter">Business / Supporter</option>
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[13px] text-[#D8CFC2]">
                Short Note (Optional)
              </label>
              <textarea
                rows={3}
                value={storyNote}
                onChange={(e) => setStoryNote(e.target.value)}
                className="w-full rounded-sm border border-white/18 bg-white/6 px-3.5 py-2.5 text-[14px] text-white focus:border-[#D96B27] focus:outline-none"
                placeholder="Share a quick intro about your journey..."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-sm bg-[#D96B27] py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#E77B38] cursor-pointer"
            >
              Sign Up for Questionnaire
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
};

export const NewsletterModal: React.FC<{ open: boolean; onClose: () => void }> = ({
  open,
  onClose,
}) => {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  return (
    <ModalShell open={open} onClose={onClose} title="Join Readers Newsletter" maxWidth="max-w-md">
      <div className="p-7 sm:p-9">
        <p className="text-[12.5px] font-medium text-[#D4A056]">Reader Dispatches</p>
        <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-white">
          Sign Up for The Newsletters
        </h2>
        <p className="mt-2.5 text-[14px] leading-relaxed text-[#C6CEC9]">
          Get updates on writing, tours, upcoming releases, and news from Peter D. Tutty.
        </p>

        {done ? (
          <div className="mt-6 rounded-sm border border-[#C88A3B]/40 bg-[#18201E] p-5 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-[#D4A056]" />
            <p className="mt-2.5 font-semibold text-white">Welcome aboard!</p>
            <p className="mt-1 text-[13.5px] text-[#C6CEC9]">
              You’re subscribed for updates from Peter D. Tutty.
            </p>
            <button
              type="button"
              onClick={() => {
                setDone(false);
                setEmail('');
                onClose();
              }}
              className="mt-5 rounded-sm bg-[#C88A3B] px-5 py-2 text-[13px] font-semibold text-[#0B1110] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!email.trim().includes('@')) return;
              setDone(true);
            }}
            className="mt-6 space-y-4"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="h-12 w-full rounded-sm border border-white/20 bg-white/8 px-4 text-[14.5px] text-white placeholder:text-[#98A39D] focus:border-[#C88A3B] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-sm bg-[#C88A3B] py-3.5 text-[14px] font-semibold text-[#0B1110] transition-colors hover:bg-[#D99D4E] cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </ModalShell>
  );
};
