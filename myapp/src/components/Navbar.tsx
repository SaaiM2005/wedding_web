import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'save-the-date', label: 'Save the Date' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'location', label: 'Venue' },
  { id: 'photobooth', label: 'Gallery' },
  { id: 'hashtags', label: 'Social' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      // Find active section
      const sectionEls = sections.map(s => document.getElementById(s.id)).filter(Boolean);
      for (let i = sectionEls.length - 1; i >= 0; i--) {
        const el = sectionEls[i];
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-30 transition-all duration-300"
        style={{
          background: scrolled
            ? 'rgba(253,246,236,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,168,83,0.3)' : 'none',
          boxShadow: scrolled ? '0 4px 20px rgba(212,168,83,0.1)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('hero')}
            whileHover={{ scale: 1.02 }}
            className="font-serif text-lg gold-shimmer"
          >
            Omkar & Nikita
          </motion.button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className="font-sans text-xs tracking-widest uppercase transition-all duration-200 relative"
                style={{
                  color: activeSection === section.id ? '#7B1F3A' : '#A07830',
                }}
              >
                {section.label}
                {activeSection === section.id && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px"
                    style={{ background: '#D4A853' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
          >
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                animate={{
                  rotate: menuOpen && i === 0 ? 45 : menuOpen && i === 2 ? -45 : 0,
                  y: menuOpen && i === 0 ? 8 : menuOpen && i === 2 ? -8 : 0,
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
                className="w-5 h-0.5"
                style={{ background: '#D4A853', borderRadius: '2px' }}
              />
            ))}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-14 left-0 right-0 z-20 px-4 py-4"
            style={{
              background: 'rgba(253,246,236,0.97)',
              backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(212,168,83,0.3)',
            }}
          >
            {sections.map((section, i) => (
              <motion.button
                key={section.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => scrollTo(section.id)}
                className="block w-full text-left py-3 px-2 font-sans text-sm tracking-widest uppercase border-b"
                style={{
                  color: activeSection === section.id ? '#7B1F3A' : '#A07830',
                  borderColor: 'rgba(212,168,83,0.2)',
                }}
              >
                {section.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
