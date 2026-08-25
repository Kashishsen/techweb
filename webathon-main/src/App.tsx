import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { EventArena } from './components/EventArena';
import { EventDetailModal } from './components/EventDetailModal';
import { Schedule } from './components/Schedule';
import { Speakers } from './components/Speakers';
import { Gallery } from './components/Gallery';
import { Sponsors } from './components/Sponsors';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { RegisterModal } from './components/RegisterModal';
import { CustomCursor } from './components/CustomCursor';
import type { FestEvent } from './types';

export function App() {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [preselectedEventId, setPreselectedEventId] = useState<string | undefined>(undefined);
  const [selectedDetailEvent, setSelectedDetailEvent] = useState<FestEvent | null>(null);
  const [cursorEnabled, setCursorEnabled] = useState(true);

  const handleOpenRegister = (eventId?: string) => {
    setPreselectedEventId(eventId || 'general');
    setRegisterModalOpen(true);
  };

  const handleExploreEvents = () => {
    const el = document.getElementById('events');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen bg-[#080b11] text-slate-100 font-sans ${cursorEnabled ? 'custom-cursor' : ''}`}>
      {/* Custom Sci-Fi Reticle Cursor */}
      <CustomCursor enabled={cursorEnabled} />

      {/* Floating Navbar */}
      <Navbar
        onOpenRegister={handleOpenRegister}
        cursorEnabled={cursorEnabled}
        onToggleCursor={() => setCursorEnabled(!cursorEnabled)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero
          onExploreEvents={handleExploreEvents}
          onOpenRegister={() => handleOpenRegister('general')}
        />

        <About />

        <EventArena
          onSelectEvent={(evt) => setSelectedDetailEvent(evt)}
          onRegisterEvent={(evtId) => handleOpenRegister(evtId)}
        />

        <Schedule />

        <Speakers />

        <Gallery />

        <Sponsors />

        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Event Details Modal */}
      <EventDetailModal
        event={selectedDetailEvent}
        onClose={() => setSelectedDetailEvent(null)}
        onRegisterEvent={(evtId) => handleOpenRegister(evtId)}
      />

      {/* General & Specialized Team Registration Modal */}
      <RegisterModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        preselectedEventId={preselectedEventId}
      />
    </div>
  );
}

export default App;
