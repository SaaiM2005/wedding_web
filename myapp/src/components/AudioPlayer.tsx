import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
  autoPlay?: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      audioRef.current.volume = 0.5; // Set reasonable background volume
      const playPromise = audioRef.current.play();
      
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            // Autoplay prevented by browser policy (needs user interaction first)
            setIsPlaying(false);
            console.log("Autoplay prevented:", error);
          });
      }
    }
  }, [autoPlay]);

  useEffect(() => {
    setTimeout(() => setShowLabel(false), 5000);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(e => console.error("Audio playback failed:", e));
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src="/Audio from ~Saai.mp3"
        loop
        preload="auto"
      />

      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="px-3 py-2 rounded-full font-sans text-xs"
            style={{
              background: 'rgba(123,31,58,0.9)',
              color: '#F0C878',
              border: '1px solid rgba(212,168,83,0.4)',
              backdropFilter: 'blur(10px)',
            }}
          >
            🎵 Audio from Saai
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #7B1F3A, #A02040)',
          border: '2px solid #D4A853',
          boxShadow: '0 4px 20px rgba(123,31,58,0.5)',
          color: '#F0C878',
          fontSize: '18px',
        }}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? '🔊' : '🔇'}
      </motion.button>

      {/* Equalizer animation */}
      {isPlaying && (
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 flex gap-0.5 items-end h-6">
          {[1, 2, 3, 4].map(i => (
            <motion.div
              key={i}
              className="w-1 rounded-full"
              style={{ background: '#D4A853' }}
              animate={{ height: ['4px', `${8 + Math.random() * 14}px`, '4px'] }}
              transition={{ duration: 0.4 + i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
