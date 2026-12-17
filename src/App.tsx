import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ConceptBar } from './components/ConceptBar';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer, type ModalType } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LegalModal } from './components/LegalModal';
import { MobileDock } from './components/MobileDock';
import { ProblemSection } from './components/ProblemSection';
import { ProofSection } from './components/ProofSection';
import { ServicesSection } from './components/ServicesSection';
import { StepsSection } from './components/StepsSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('AC repair');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [inputFocused, setInputFocused] = useState(false);

  const handleBookService = (service: string) => {
    setSelectedService(service);
    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-night text-sand">
      <ConceptBar />
      <Header />
      <main id="top">
        <Hero />
        <ProblemSection />
        <ServicesSection onBookService={handleBookService} />
        <StepsSection />
        <ProofSection />
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onFieldFocusChange={setInputFocused}
        />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer onOpenModal={(modal) => setActiveModal(modal)} />
      <MobileDock hidden={Boolean(activeModal) || inputFocused} />
      <LegalModal activeModal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
