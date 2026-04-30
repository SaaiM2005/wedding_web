import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FDF6EC 0%, #F5E6D3 50%, #FAF3E0 100%)' }}
    >
      {/* Parallax background petals */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        {/* Large decorative mandala */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: '700px', height: '700px', opacity: 0.06 }}>
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            {Array.from({ length: 16 }).map((_, i) => (
              <g key={i} transform={`rotate(${i * 22.5} 100 100)`}>
                <ellipse cx="100" cy="30" rx="8" ry="25" fill="#D4A853" />
                <ellipse cx="100" cy="60" rx="4" ry="12" fill="#A07830" />
                <circle cx="100" cy="100" r="3" fill="#D4A853" />
              </g>
            ))}
            <circle cx="100" cy="100" r="20" stroke="#D4A853" strokeWidth="1" fill="none" />
            <circle cx="100" cy="100" r="35" stroke="#D4A853" strokeWidth="0.5" fill="none" />
            <circle cx="100" cy="100" r="50" stroke="#D4A853" strokeWidth="0.5" fill="none" />
          </svg>
        </div>

        {/* Floating petals */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-soft"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: 12 + Math.random() * 20,
              opacity: 0.15 + Math.random() * 0.2,
            }}
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 360],
              x: [-5, 5, -5],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          >
            ❀
          </motion.div>
        ))}
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6">
        {/* Decorative top element */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-DEFAULT" />
          <span className="text-gold-DEFAULT text-xl">✦</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-DEFAULT" />
        </motion.div>

        {/* "With the blessings of" */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-sans text-xs tracking-widest uppercase mb-4"
          style={{ color: '#A07830' }}
        >
          With the Blessings of Our Families
        </motion.p>

        {/* Main couple names */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
          className="font-serif text-6xl md:text-8xl mb-4 gold-shimmer"
          style={{ lineHeight: 1.1 }}
        >
          Omkar
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex items-center justify-center gap-4 my-3"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-deep to-transparent" />
          <span className="font-serif text-2xl text-rose-deep italic">&amp;</span>
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-rose-deep to-transparent" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 1, ease: 'easeOut' }}
          className="font-serif text-6xl md:text-8xl gold-shimmer"
          style={{ lineHeight: 1.1 }}
        >
          Nikita
        </motion.h1>

        {/* Date teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-8 inline-block"
        >
          <div className="px-8 py-3 rounded-full font-sans text-sm tracking-widest"
            style={{
              background: 'linear-gradient(135deg, rgba(212,168,83,0.15), rgba(212,168,83,0.05))',
              border: '1px solid rgba(212,168,83,0.4)',
              color: '#7B1F3A',
              letterSpacing: '0.2em',
            }}>
            20TH JUNE 2026 • 3:40 PM
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <p className="text-xs tracking-widest uppercase" style={{ color: '#A07830' }}>Scroll to explore</p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1"
            style={{ borderColor: '#D4A853' }}
          >
            <div className="w-1 h-2 rounded-full" style={{ background: '#D4A853' }} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Corner decorations */}
      {['top-4 left-4', 'top-4 right-4', 'bottom-4 left-4', 'bottom-4 right-4'].map((pos, i) => (
        <motion.div
          key={i}
          className={`absolute ${pos} text-2xl`}
          style={{ color: 'rgba(212,168,83,0.4)' }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: i * 5 }}
        >
          ✿
        </motion.div>
      ))}
    </section>
  );
};

export default HeroSection;
