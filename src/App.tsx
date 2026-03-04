/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Music, Ticket, Palmtree, Waves } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function App() {
  const targetDate = new Date('2026-06-30T00:00:00');
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0a192f]">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Sky Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900 via-blue-900 to-black opacity-80" />
        
        {/* Central "Waterfall" Light Beam */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-32 h-full waterfall-gradient blur-3xl opacity-40" />
        
        {/* Atmospheric Clouds (Simulated with gradients) */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        
        {/* Palm Tree Silhouettes (Left) */}
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 opacity-20 pointer-events-none">
          <Palmtree className="w-full h-full text-black transform -scale-x-100 translate-y-20" />
        </div>
        
        {/* Palm Tree Silhouettes (Right) */}
        <div className="absolute bottom-0 right-0 w-1/3 h-2/3 opacity-20 pointer-events-none">
          <Palmtree className="w-full h-full text-black translate-y-20" />
        </div>

        {/* Waves at bottom */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-cyan-900/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <AnimatePresence>
          {isLoaded && (
            <>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="mb-4"
              >
                <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-xs font-mono tracking-widest uppercase">
                  <Music size={14} />
                  Live Experience 2026
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                className="font-display text-7xl md:text-9xl lg:text-[12rem] leading-none tracking-tighter text-white text-glow mb-8"
              >
                TROPICAL<br />
                <span className="text-cyan-400">VIBES</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 w-full max-w-4xl"
              >
                {countdownItems.map((item, index) => (
                  <div key={item.label} className="glass rounded-2xl p-6 flex flex-col items-center justify-center">
                    <span className="text-4xl md:text-6xl font-display text-white mb-1">
                      {String(item.value).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] md:text-xs font-mono text-cyan-400 tracking-widest">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="flex flex-col md:flex-row items-center gap-8 text-cyan-100/70 font-sans mb-12"
              >
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-cyan-400" />
                  <span className="tracking-wide">PARADISE ISLAND ARENA</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-cyan-400" />
                  <span className="tracking-wide">JUNE 30, 2026</span>
                </div>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 1)", color: "#000" }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.5 }}
                className="group flex items-center gap-3 px-10 py-5 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg transition-all duration-300 cursor-pointer"
              >
                <Ticket className="group-hover:rotate-12 transition-transform" />
                GET TICKETS NOW
              </motion.button>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.1, 0.3, 0.1],
              y: [0, -40, 0],
              x: [0, 20, 0]
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity, 
              delay: i * 0.5 
            }}
            className="absolute"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
          >
            <Waves className="text-cyan-400/20 w-12 h-12" />
          </motion.div>
        ))}
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black to-transparent z-5" />
    </main>
  );
}
