import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Envelope from './components/Envelope';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ScratchCard from './components/ScratchCard';
import TimelineSection from './components/TimelineSection';
import LocationSection from './components/LocationSection';
import PhotoBooth from './components/PhotoBooth';
import HashtagSection from './components/HashtagSection';
import FooterSection from './components/FooterSection';
import AudioPlayer from './components/AudioPlayer';
import './index.css';

const App: React.FC = () => {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showMain, setShowMain] = useState(false);

  const handleEnvelopeOpen = () => {
    setEnvelopeOpened(true);
    setTimeout(() => setShowMain(true), 400);
  };

  return (
    <div className="relative min-h-screen">
      {/* Envelope overlay */}
      <AnimatePresence>
        {!envelopeOpened && (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          >
            <Envelope onOpen={handleEnvelopeOpen} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main website */}
      <AnimatePresence>
        {showMain && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Navbar />
            <AudioPlayer autoPlay={true} />

            <main>
              <HeroSection />
              <ScratchCard />
              <TimelineSection />
              <LocationSection />
              <PhotoBooth />
              <HashtagSection />
            </main>

            <FooterSection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
