import { useState } from 'react';
import { BOOKS, BookItem } from './data/siteContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { FeaturedReleases } from './components/FeaturedReleases';
import { LibrarySection } from './components/LibrarySection';
import { SpotlightAndUpcoming } from './components/SpotlightAndUpcoming';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MsProjectSection } from './components/MsProjectSection';
import { NewsletterContactSection } from './components/NewsletterContactSection';
import { Footer } from './components/Footer';
import {
  BookDetailModal,
  MsSignupModal,
  NewsletterModal,
  SamplePdfModal,
  TrailerModal,
} from './components/Modals';

export default function App() {
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [samplePdfOpen, setSamplePdfOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [msSignupOpen, setMsSignupOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [heroIsLight, setHeroIsLight] = useState(false);

  const sydney = BOOKS.find((b) => b.id === 'sydney')!;
  const arrowtown = BOOKS.find((b) => b.id === 'arrowtown')!;
  const thisMortalStar = BOOKS.find((b) => b.id === 'this-mortal-star')!;
  const soundsOfSilence = BOOKS.find((b) => b.id === 'sounds-of-silence')!;

  return (
    <div className="min-h-screen bg-[#0B1110] text-[#141918]">
      <Navbar
        onOpenNewsletter={() => setNewsletterOpen(true)}
        lightHero={heroIsLight}
      />

      <main>
        <HeroSection
          books={BOOKS}
          onInspectBook={setSelectedBook}
          onOpenTrailer={() => setTrailerOpen(true)}
          onOpenSamplePdf={() => setSamplePdfOpen(true)}
          onThemeChange={setHeroIsLight}
        />

        <AboutSection />

        <FeaturedReleases
          sydney={sydney}
          arrowtown={arrowtown}
          onInspectBook={setSelectedBook}
          onOpenSamplePdf={() => setSamplePdfOpen(true)}
          onOpenTrailer={() => setTrailerOpen(true)}
        />

        <LibrarySection books={BOOKS} onInspectBook={setSelectedBook} />

        <SpotlightAndUpcoming
          spotlightBook={thisMortalStar}
          upcomingBook={soundsOfSilence}
          onInspectBook={setSelectedBook}
        />

        <TestimonialsSection />

        <MsProjectSection onOpenMsSignup={() => setMsSignupOpen(true)} />

        <NewsletterContactSection />
      </main>

      <Footer />

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onOpenSamplePdf={() => setSamplePdfOpen(true)}
        onOpenTrailer={() => setTrailerOpen(true)}
      />
      <SamplePdfModal open={samplePdfOpen} onClose={() => setSamplePdfOpen(false)} />
      <TrailerModal open={trailerOpen} onClose={() => setTrailerOpen(false)} />
      <MsSignupModal open={msSignupOpen} onClose={() => setMsSignupOpen(false)} />
      <NewsletterModal open={newsletterOpen} onClose={() => setNewsletterOpen(false)} />
    </div>
  );
}
