import React, { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GlitterParticle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  duration: number;
  shape: string;
}

interface EnvelopeProps {
  onOpen: () => void;
}

const COLORS = [
  '#D4A853', '#F0C878', '#A07830',
  '#F9D5D3', '#D4687A', '#F2B5C0',
  '#ffffff', '#FFE066', '#FF9EAA',
];

const SHAPES = ['◆', '✦', '★', '✿', '•', '❋', '✸'];

export const Envelope: React.FC<EnvelopeProps> = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [particles, setParticles] = useState<GlitterParticle[]>([]);
  const [showInvite, setShowInvite] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const spawnParticles = useCallback(() => {
    const newParticles: GlitterParticle[] = Array.from({ length: 80 }, (_, i) => ({
      id: Date.now() + i,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 6 + Math.random() * 14,
      duration: 1.2 + Math.random() * 1.5,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 3000);
  }, []);

  const handleSealClick = () => {
    if (isOpen) return;
    setIsOpen(true);
    spawnParticles();

    // Play paper crackle sound
    const audio = new Audio('/freesound_community-papercrackle3-36110.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));

    setTimeout(() => {
      setShowInvite(true);
      setTimeout(() => onOpen(), 1800);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: 'linear-gradient(135deg, #1a0a00 0%, #3d1a1a 40%, #1a0a00 100%)' }}>

      {/* Stars background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      {/* Glitter particles */}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, scale: 1, x: '-50%', y: '-50%' }}
            animate={{ opacity: 0, scale: 0, y: '-200%' }}
            transition={{ duration: p.duration, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: `${p.x}%`,
              top: `${p.y}%`,
              color: p.color,
              fontSize: p.size,
              pointerEvents: 'none',
              zIndex: 60,
            }}
          >
            {p.shape}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Envelope */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative w-96"
        style={{ filter: 'drop-shadow(0 20px 60px rgba(212,168,83,0.4))' }}
      >
        {/* Envelope body */}
        <div
          className="relative rounded-lg overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #FDF6EC, #FAF3E0)',
            border: '2px solid #D4A853',
            height: '260px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 3px rgba(255,255,255,0.3)',
          }}
        >
          {/* Envelope flap */}
          <motion.div
            animate={isOpen ? { rotateX: -180, y: -20 } : { rotateX: 0, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '130px',
              zIndex: 10,
            }}
          >
            {/* Flap shape */}
            <div style={{
              width: 0,
              height: 0,
              borderLeft: '192px solid transparent',
              borderRight: '192px solid transparent',
              borderTop: '130px solid #D4A853',
              position: 'absolute',
              top: 0,
              left: 0,
            }} />
            <div style={{
              width: 0,
              height: 0,
              borderLeft: '189px solid transparent',
              borderRight: '189px solid transparent',
              borderTop: '128px solid #FAF3E0',
              position: 'absolute',
              top: 0,
              left: '3px',
            }} />
          </motion.div>

          {/* Bottom triangles */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0,
            width: 0, height: 0,
            borderLeft: '192px solid #D4A853',
            borderTop: '130px solid transparent',
          }} />
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: 0, height: 0,
            borderRight: '192px solid #D4A853',
            borderTop: '130px solid transparent',
          }} />
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            width: 0, height: 0,
            margin: '0 auto',
            borderLeft: '192px solid transparent',
            borderRight: '192px solid transparent',
            borderBottom: '130px solid #E8C97A',
          }} />

          {/* Inner content visible when open */}
          <AnimatePresence>
            {showInvite && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: -30, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex flex-col items-center justify-center z-20 px-8"
              >
                <p className="text-maroon font-serif text-sm text-center">You're Invited to</p>
                <h2 className="text-maroon font-serif text-xl font-bold mt-1">Omkar & Nikita's</h2>
                <p className="text-gold font-serif text-base">Wedding</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Wax seal / click target */}
        <motion.button
          onClick={handleSealClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            opacity: isOpen ? 0 : 1,
            scale: isOpen ? 0 : 1,
            boxShadow: isOpen ? 'none' : ['0 0 10px rgba(212,168,83,0.4)', '0 0 30px rgba(212,168,83,0.8)', '0 0 10px rgba(212,168,83,0.4)'] 
          }}
          transition={{ duration: isOpen ? 0.3 : 2, repeat: isOpen ? 0 : Infinity }}
          className="absolute left-[42%] top-1/3 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center z-30"
          style={{
            background: 'linear-gradient(135deg, #7B1F3A, #A02040)',
            border: '3px solid #D4A853',
            cursor: isOpen ? 'default' : 'pointer',
          }}
        >
          <span className="text-gold text-xl">✦</span>
        </motion.button>
      </motion.div>

      {/* Instructions */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpen ? 0 : 1 }}
        className="absolute bottom-16 text-center text-sm"
        style={{ color: 'rgba(240,200,120,0.7)' }}
      >
        Click the seal to open your invitation ✨
      </motion.p>

      {/* Couple names above */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-16 text-center"
      >
        <h1 className="font-serif text-3xl md:text-4xl gold-shimmer">Omkar & Nikita</h1>
        <p className="text-xs mt-2" style={{ color: 'rgba(240,200,120,0.6)', letterSpacing: '0.3em' }}>ARE GETTING MARRIED</p>
      </motion.div>
    </div>
  );
};

export default Envelope;
