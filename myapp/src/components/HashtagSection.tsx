import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const hashtags = [
  { tag: '#Omkita\'sWedding', emoji: '💍', delay: 0, rotate: -3 },
  { tag: '#NikiOmWedding', emoji: '💕', delay: 0.5, rotate: 2 },
  { tag: '#Narudi_la_jayacha', emoji: '🎊', delay: 1, rotate: -1 },
];

const HashtagSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as any, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      id="hashtags"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #7B1F3A 0%, #4A0F22 50%, #7B1F3A 100%)' }}
    >
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/5 font-serif select-none"
            style={{
              fontSize: 20 + Math.random() * 40,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.03, 0.08, 0.03], rotate: [0, 10, 0] }}
            transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 4 }}
          >
            #
          </motion.div>
        ))}

        {/* Gold floral accents */}
        {['top-8 left-8', 'top-8 right-8', 'bottom-8 left-8', 'bottom-8 right-8'].map((pos, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} text-4xl opacity-20`}
            style={{ color: '#D4A853' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: i * 5 }}
          >
            ✿
          </motion.div>
        ))}
      </div>

      <div className="divider-flourish mb-16 max-w-2xl mx-auto" style={{
        background: 'linear-gradient(90deg, transparent, rgba(212,168,83,0.5), transparent)',
      }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: 'rgba(240,200,120,0.7)' }}>
          Share the joy
        </p>
        <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
          📢 Tag Us!
        </h2>
        <p className="font-sans text-base max-w-md mx-auto" style={{ color: 'rgba(249,213,211,0.8)' }}>
          Don't forget to tag us on social media and share the love! 🌸
        </p>
      </motion.div>

      {/* Hashtag cards */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-3xl mx-auto">
        {hashtags.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40, rotate: item.rotate }}
            animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40, rotate: inView ? item.rotate : item.rotate }}
            transition={{ duration: 0.7, delay: item.delay + 0.3, type: 'spring', stiffness: 100 }}
            className="hashtag-float relative cursor-pointer group"
            style={{ animationDelay: `${item.delay}s` }}
            whileHover={{ scale: 1.05, rotate: 0 }}
          >
            <div
              className="relative px-6 py-5 rounded-2xl text-center min-w-48"
              style={{
                background: 'linear-gradient(135deg, rgba(212,168,83,0.15), rgba(212,168,83,0.05))',
                border: '2px solid rgba(212,168,83,0.5)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.1)',
              }}
            >
              {/* Glow effect on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.2) 0%, transparent 70%)' }}
              />

              <div className="text-3xl mb-2">{item.emoji}</div>
              <p
                className="font-sans font-semibold text-sm md:text-base break-all"
                style={{ color: '#F0C878', letterSpacing: '0.02em' }}
              >
                {item.tag}
              </p>

              {/* Copy hint */}
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="mt-2 text-xs"
                style={{ color: 'rgba(240,200,120,0.6)' }}
              >
                Click to copy ✦
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social media platforms */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ delay: 1.2 }}
        className="flex items-center justify-center gap-6 mt-12"
      >
        {['📸 Instagram', '📘 Facebook', '🐦 Twitter'].map((platform, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className="font-sans text-xs tracking-widest py-2 px-4 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(212,168,83,0.3)',
              color: 'rgba(240,200,120,0.7)',
            }}
          >
            {platform}
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ delay: 1.5 }}
        className="text-center mt-12 font-serif text-lg italic"
        style={{ color: 'rgba(249,213,211,0.6)' }}
      >
        "Every photo tells a story of our love ❤️"
      </motion.p>
    </section>
  );
};

export default HashtagSection;
