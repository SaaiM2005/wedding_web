import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// Placeholder images using gradient divs with emoji — user will replace with real photos
const photos = [
  { id: 1, emoji: '💑', label: 'Together', gradient: 'linear-gradient(135deg, #F9D5D3, #F2B5C0)' },
  { id: 2, emoji: '💍', label: 'Ring', gradient: 'linear-gradient(135deg, #FAF3E0, #F0C878)' },
  { id: 3, emoji: '🌸', label: 'Moments', gradient: 'linear-gradient(135deg, #F2B5C0, #D4A853)' },
  { id: 4, emoji: '✨', label: 'Sparkle', gradient: 'linear-gradient(135deg, #F0C878, #F9D5D3)' },
  { id: 5, emoji: '🎊', label: 'Celebrate', gradient: 'linear-gradient(135deg, #D4687A, #F9D5D3)' },
  { id: 6, emoji: '🌹', label: 'Love', gradient: 'linear-gradient(135deg, #FAF3E0, #F2B5C0)' },
];

const PhotoBooth: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as any, { once: true, margin: '-80px' });
  const [lightbox, setLightbox] = useState<typeof photos[0] | null>(null);

  return (
    <section
      ref={ref}
      id="photobooth"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FDF6EC 100%)' }}
    >
      <div className="divider-flourish mb-16 max-w-2xl mx-auto" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: '#A07830' }}>
          Our Story
        </p>
        <h2 className="font-serif text-4xl md:text-5xl" style={{ color: '#7B1F3A' }}>
          📸 Photo Gallery
        </h2>
        <p className="mt-3 font-sans text-sm" style={{ color: '#A07830' }}>
          Capturing moments that tell our love story
        </p>
      </motion.div>

      {/* Photo Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.8, y: inView ? 0 : 30 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => setLightbox(photo)}
            className="photo-card relative rounded-xl overflow-hidden cursor-pointer group"
            style={{
              background: photo.gradient,
              border: '2px solid rgba(212,168,83,0.3)',
              aspectRatio: '4/3',
            }}
          >
            {/* Placeholder content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl mb-2">{photo.emoji}</span>
              <p className="font-serif text-sm" style={{ color: '#7B1F3A', opacity: 0.7 }}>{photo.label}</p>
            </div>

            {/* Hover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'rgba(123,31,58,0.3)', backdropFilter: 'blur(2px)' }}
            >
              <div className="text-white text-center">
                <span className="text-3xl">🔍</span>
                <p className="font-sans text-xs mt-1 tracking-widest uppercase">View</p>
              </div>
            </motion.div>

            {/* Gold shimmer on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, transparent, #D4A853, transparent)' }} />
          </motion.div>
        ))}
      </div>

      {/* Placeholder notice */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ delay: 0.8 }}
        className="text-center mt-8 font-sans text-xs italic"
        style={{ color: 'rgba(160,120,48,0.6)' }}
      >
        ✨ Photos will be added soon — stay tuned!
      </motion.p>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(26,10,0,0.85)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl overflow-hidden"
              style={{
                background: lightbox.gradient,
                border: '3px solid #D4A853',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
                aspectRatio: '4/3',
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-8xl mb-4">{lightbox.emoji}</span>
                <p className="font-serif text-2xl" style={{ color: '#7B1F3A' }}>{lightbox.label}</p>
                <p className="font-sans text-xs mt-2 tracking-widest uppercase" style={{ color: '#A07830' }}>
                  Photo coming soon
                </p>
              </div>

              {/* Close button */}
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center text-white"
                style={{ background: 'rgba(123,31,58,0.8)' }}
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoBooth;
