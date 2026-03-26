'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function Header() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    // Set initial time
    setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));

    // Update time every second
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false }));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-between w-full bg-slate-900/50 border-b border-slate-700/50 px-8 py-4 backdrop-blur-sm">
      {/* Logo / Title */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          PNL Dashboard
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">Risk Monitor</p>
      </div>

      {/* Live Clock */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-sm text-slate-400 uppercase tracking-wide mb-1">
          Current Time
        </p>
        <p className="text-lg font-mono font-semibold text-blue-400">
          {time || '00:00:00'}
        </p>
      </motion.div>

      {/* Live Badge */}
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/50">
        <motion.div
          className="w-2 h-2 rounded-full bg-emerald-400"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span className="text-sm font-semibold text-emerald-300 uppercase tracking-wide">
          Live
        </span>
      </div>
    </div>
  );
}
