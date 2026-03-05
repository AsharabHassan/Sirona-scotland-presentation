'use client'

import { motion } from 'framer-motion'

export default function IdleScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-navy relative overflow-hidden">
      {/* Ambient floating circles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-teal/10"
            style={{
              width: (i + 1) * 60 + 80,
              height: (i + 1) * 60 + 80,
              left: `${(i * 17 + 5) % 90}%`,
              top: `${(i * 23 + 10) % 85}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: i * 1.2 + 4,
              repeat: Infinity,
              delay: i * 0.8,
            }}
          />
        ))}
      </div>

      {/* Logo area */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Teal glow ring */}
        <motion.div
          className="w-64 h-64 rounded-full border-2 border-teal/40 flex items-center justify-center"
          animate={{
            boxShadow: [
              '0 0 20px #00B4D840',
              '0 0 80px #00B4D860',
              '0 0 20px #00B4D840',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="text-center px-4">
            <p className="text-5xl font-black tracking-widest text-white">SIRONA</p>
            <p className="text-teal text-sm tracking-[0.3em] font-semibold mt-1">AESTHETICS</p>
          </div>
        </motion.div>

        <motion.p
          className="text-white/40 text-lg tracking-widest font-medium uppercase"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Tap anywhere to begin
        </motion.p>
      </motion.div>
    </div>
  )
}
