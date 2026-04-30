import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const LocationSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref as any, { once: true, margin: '-80px' });

  const mapsUrl = 'https://share.google/mGvhgReRlE6rIBhJJ';

  return (
    <section
      ref={ref}
      id="location"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FDF6EC 0%, #F5E6D3 100%)' }}
    >
      <div className="divider-flourish mb-16 max-w-2xl mx-auto" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: '#A07830' }}>
          Find Us Here
        </p>
        <h2 className="font-serif text-4xl md:text-5xl" style={{ color: '#7B1F3A' }}>
          📍 Venue
        </h2>
        <p className="mt-3 font-sans text-sm" style={{ color: '#A07830' }}>
          We can't wait to celebrate with you
        </p>
      </motion.div>

      {/* Map container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            border: '3px solid #D4A853',
            boxShadow: '0 20px 60px rgba(212,168,83,0.25)',
          }}
        >
          {/* Gold frame top bar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ background: 'linear-gradient(135deg, #D4A853, #F0C878, #A07830)' }}
          >
            <span className="text-white text-sm">📍</span>
            <span className="font-sans text-sm text-white font-semibold tracking-wide">Morya Mangal Karyalaya</span>
          </div>

          {/* Map embed — Morya Mangal Karyalaya */}
          <div className="relative" style={{ paddingBottom: '60%' }}>
            <iframe
              title="Morya Mangal Karyalaya — Wedding Venue"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4101.243701724811!2d73.90452340000002!3d19.012587500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd37e147881061%3A0x7779872426b2e1a3!2sMorya%20Mangal%20Karyalaya!5e1!3m2!1sen!2sin!4v1777562435564!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Bottom actions */}
          <div
            className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4"
            style={{ background: 'rgba(253,246,236,0.95)', borderTop: '1px solid rgba(212,168,83,0.3)' }}
          >
            <div className="text-center sm:text-left">
              <p className="font-serif text-lg" style={{ color: '#7B1F3A' }}>Morya Mangal Karyalaya</p>
              <p className="font-sans text-xs mt-1" style={{ color: '#A07830' }}>20th June 2026 • 3:40 PM onwards</p>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full font-sans text-sm font-semibold text-white transition-transform hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #D4A853, #A07830)',
                boxShadow: '0 4px 15px rgba(212,168,83,0.4)',
                textDecoration: 'none',
              }}
            >
              <span>🗺️</span>
              Open in Google Maps
            </a>
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { icon: '📅', label: 'Date', value: '20th June 2026' },
            { icon: '⏰', label: 'Time', value: '3:40 PM onwards' },
            { icon: '📞', label: 'RSVP', value: 'Contact family' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 30 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="text-center p-4 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(212,168,83,0.3)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="text-2xl mb-1">{item.icon}</div>
              <p className="font-sans text-xs uppercase tracking-widest mb-1" style={{ color: '#A07830' }}>{item.label}</p>
              <p className="font-serif text-base" style={{ color: '#7B1F3A' }}>{item.value}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default LocationSection;
