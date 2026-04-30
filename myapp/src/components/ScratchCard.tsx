import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const ScratchCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef as any, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#7B1F3A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(212,168,83,0.3)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(212,168,83,0.7)';
    ctx.font = 'bold 16px serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ SCRATCH HERE ✦', canvas.width / 2, canvas.height / 2 - 10);
    ctx.font = '12px serif';
    ctx.fillText('Reveal the date', canvas.width / 2, canvas.height / 2 + 15);
  }, [inView]);

  const getPos = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ('touches' in e) {
      return { x: (e.touches[0].clientX - rect.left) * scaleX, y: (e.touches[0].clientY - rect.top) * scaleY };
    }
    return { x: ((e as React.MouseEvent).clientX - rect.left) * scaleX, y: ((e as React.MouseEvent).clientY - rect.top) * scaleY };
  };

  const scratch = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isScratching || isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e, canvas);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    for (let i = 3; i < imageData.data.length; i += 4) { if (imageData.data[i] < 128) transparent++; }
    const percent = (transparent / (canvas.width * canvas.height)) * 100;
    setScratchPercent(percent);
    if (percent > 55) { setIsRevealed(true); ctx.clearRect(0, 0, canvas.width, canvas.height); }
  };

  return (
    <section
      ref={sectionRef}
      id="save-the-date"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAF3E0 0%, #F5E6D3 100%)' }}
    >
      <div className="divider-flourish mb-16 max-w-2xl mx-auto" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: '#A07830' }}>Interactive</p>
        <h2 className="font-serif text-4xl md:text-5xl" style={{ color: '#7B1F3A' }}>Save the Date</h2>
        <p className="mt-3 font-sans text-sm" style={{ color: '#A07830' }}>Scratch below to reveal the special details ✨</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: inView ? 1 : 0, scale: inView ? 1 : 0.9 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-sm mx-auto"
      >
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #FDF6EC, #FAF3E0)',
            border: '2px solid #D4A853',
            boxShadow: '0 20px 60px rgba(212,168,83,0.3)',
            minHeight: '280px',
          }}
        >
          {['top-3 left-3', 'top-3 right-3', 'bottom-3 left-3', 'bottom-3 right-3'].map((pos, i) => (
            <div key={i} className={`absolute ${pos} text-gold-DEFAULT text-lg opacity-60`}>✦</div>
          ))}

          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <div className="text-4xl mb-3">💍</div>
            <p className="font-sans text-xs tracking-widest uppercase mb-2" style={{ color: '#A07830' }}>You Are Cordially Invited</p>
            <h3 className="font-serif text-3xl mb-1" style={{ color: '#7B1F3A' }}>Omkar & Nikita</h3>
            <p className="font-serif italic text-lg mb-4" style={{ color: '#A07830' }}>are getting married</p>
            <div className="divider-flourish w-full mb-4" />

            {isRevealed ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <div className="flex items-center gap-3 justify-center mb-2">
                  <span className="text-2xl">📅</span>
                  <p className="font-serif text-xl font-semibold" style={{ color: '#7B1F3A' }}>20th June 2026</p>
                </div>
                <div className="flex items-center gap-3 justify-center">
                  <span className="text-2xl">⏰</span>
                  <p className="font-serif text-xl font-semibold" style={{ color: '#7B1F3A' }}>3:40 PM</p>
                </div>
              </motion.div>
            ) : (
              <div className="flex items-center gap-3 justify-center">
                <span className="text-2xl">📅</span>
                <p className="font-serif text-lg" style={{ color: '#D4A853' }}>??th ???? 2026</p>
              </div>
            )}
          </div>

          {!isRevealed && inView && (
            <canvas
              ref={canvasRef}
              width={380}
              height={280}
              className="scratch-canvas absolute inset-0 w-full h-full rounded-2xl"
              onMouseDown={() => setIsScratching(true)}
              onMouseUp={() => setIsScratching(false)}
              onMouseLeave={() => setIsScratching(false)}
              onMouseMove={scratch}
              onTouchStart={() => setIsScratching(true)}
              onTouchEnd={() => setIsScratching(false)}
              onTouchMove={scratch}
            />
          )}

          {isRevealed && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                position: 'absolute', inset: 0,
                background: 'rgba(240,200,120,0.4)',
                borderRadius: '1rem',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {!isRevealed && (
          <div className="mt-4 h-1 rounded-full overflow-hidden" style={{ background: '#F5E6D3' }}>
            <motion.div
              style={{
                height: '100%',
                borderRadius: '9999px',
                background: 'linear-gradient(90deg, #D4A853, #F0C878)',
                width: `${Math.min(scratchPercent * 1.8, 100)}%`,
              }}
              animate={{ width: `${Math.min(scratchPercent * 1.8, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default ScratchCard;
