import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const FooterSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as any, { once: true });

  return (
    <footer
      ref={ref}
      className="relative py-16 px-4 text-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #1a0a00, #0d0500)' }}
    >
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-DEFAULT" />
          <span className="text-gold-DEFAULT text-xl">✦</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-DEFAULT" />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl gold-shimmer mb-3">
          Omkar & Nikita
        </h2>
        <p className="font-serif italic text-lg mb-6" style={{ color: 'rgba(249,213,211,0.7)' }}>
          Celebrating Love, Together
        </p>

        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="font-sans text-sm" style={{ color: 'rgba(240,200,120,0.7)' }}>20th June 2026</span>
          <span style={{ color: 'rgba(212,168,83,0.5)' }}>•</span>
          <span className="font-sans text-sm" style={{ color: 'rgba(240,200,120,0.7)' }}>3:40 PM</span>
        </div>

        <p className="font-sans text-xs" style={{ color: 'rgba(212,168,83,0.4)', letterSpacing: '0.2em' }}>
          MADE WITH ❤️ FOR OUR SPECIAL DAY
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold-dark opacity-40" />
          <span className="text-gold-dark opacity-40">✿</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold-dark opacity-40" />
        </div>
      </motion.div>
    </footer>
  );
};

export default FooterSection;
