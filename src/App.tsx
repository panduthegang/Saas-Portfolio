import { useState } from 'react';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-paper text-cobalt">
      <Header onContactClick={() => setContactOpen(true)} />
      <main className="flex-1">
        <HeroSection onContactClick={() => setContactOpen(true)} />
      </main>
      <Footer onContactClick={() => setContactOpen(true)} />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
