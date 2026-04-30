import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface TimelineEvent {
  id: string;
  icon: string;
  title: string;
  time: string;
  description: string;
  color: string;
}

const events: TimelineEvent[] = [
  {
    id: 'engagement',
    icon: '💍',
    title: 'Engagement Ceremony',
    time: '11:05 AM',
    description: 'The beautiful beginning — exchanging rings and promising forever',
    color: '#D4A853',
  },
  {
    id: 'haldi',
    icon: '🌼',
    title: 'Haldi Ceremony',
    time: '12:30 PM',
    description: 'Blessed with turmeric, laughter, and love from family & friends',
    color: '#F0C878',
  },
  {
    id: 'wedding',
    icon: '👰🤵',
    title: 'Wedding Ceremony',
    time: '3:40 PM',
    description: 'Seven sacred vows, one eternal union under the holy fire',
    color: '#D4687A',
  },
];

const TimelineItem: React.FC<{ event: TimelineEvent; index: number; isLast: boolean }> = ({ event, index, isLast }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as any, { once: true, margin: '-80px' });

  return (
    <div ref={ref as any} className="relative flex gap-6 md:gap-10">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -30 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        className="hidden md:flex flex-col items-end justify-start pt-4 w-32 flex-shrink-0"
      >
        <span className="font-serif text-xl font-semibold" style={{ color: '#7B1F3A' }}>{event.time}</span>
      </motion.div>

      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: inView ? 1 : 0, opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 + 0.1, type: 'spring', stiffness: 200 }}
          className="relative z-10 w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${event.color}33, ${event.color}11)`,
            border: `3px solid ${event.color}`,
            boxShadow: `0 0 20px ${event.color}44`,
          }}
        >
          {event.icon}
        </motion.div>

        {!isLast && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: inView ? 1 : 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
            style={{
              width: '2px',
              height: '100px',
              background: `linear-gradient(180deg, ${event.color}, ${events[(index + 1) % events.length].color})`,
              transformOrigin: 'top',
              marginTop: '8px',
            }}
          />
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 30 }}
        transition={{ duration: 0.6, delay: index * 0.2 + 0.15 }}
        className="pb-12 pt-2 flex-1"
      >
        <span className="md:hidden font-sans text-xs tracking-widest uppercase mb-1 block" style={{ color: event.color }}>
          {event.time}
        </span>
        <div
          className="p-5 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.7)',
            border: `1px solid ${event.color}33`,
            backdropFilter: 'blur(10px)',
            boxShadow: `0 4px 20px ${event.color}22`,
          }}
        >
          <h3 className="font-serif text-xl mb-1" style={{ color: '#7B1F3A' }}>{event.title}</h3>
          <p className="font-sans text-sm leading-relaxed" style={{ color: '#8B6914' }}>{event.description}</p>
        </div>
      </motion.div>
    </div>
  );
};

const TimelineSection: React.FC = () => {
  const headerRef = useRef<HTMLElement>(null);
  const headerInView = useInView(headerRef as any, { once: true });

  return (
    <section
      id="timeline"
      className="relative py-24 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #F5E6D3 0%, #FDF6EC 100%)' }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute right-0 top-1/4 opacity-5 text-9xl font-serif" style={{ color: '#D4A853' }}>❀</div>
        <div className="absolute left-0 bottom-1/4 opacity-5 text-9xl font-serif" style={{ color: '#D4A853' }}>✿</div>
      </div>

      <div className="divider-flourish mb-16 max-w-2xl mx-auto" />

      <motion.div
        ref={headerRef as any}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: headerInView ? 1 : 0, y: headerInView ? 0 : 30 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <p className="font-sans text-xs tracking-widest uppercase mb-3" style={{ color: '#A07830' }}>20th June 2026</p>
        <h2 className="font-serif text-4xl md:text-5xl" style={{ color: '#7B1F3A' }}>The Day's Journey</h2>
        <p className="mt-3 font-sans text-sm" style={{ color: '#A07830' }}>A celebration in beautiful moments</p>
      </motion.div>

      <div className="max-w-2xl mx-auto">
        {events.map((event, index) => (
          <TimelineItem key={event.id} event={event} index={index} isLast={index === events.length - 1} />
        ))}
      </div>
    </section>
  );
};

export default TimelineSection;
