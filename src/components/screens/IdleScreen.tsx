'use client'

import { motion } from 'framer-motion'

export default function IdleScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center justify-center">
      <div className="mesh-bg" />

      {/* Corner decorators */}
      <div className="corner-tl" />
      <div className="corner-tr" />
      <div className="corner-bl" />
      <div className="corner-br" />

      {/* Scanning line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent pointer-events-none"
        animate={{ y: ['-10vh', '110vh'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Top label */}
        <motion.p
          className="font-ui text-teal text-xs tracking-[0.5em] uppercase mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          AI — Powered Growth
        </motion.p>

        {/* Main wordmark */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display font-light text-white leading-none tracking-[-0.02em] select-none" style={{ fontSize: 'clamp(72px, 22vw, 180px)' }}>
            SIRONA
          </h1>
          {/* Teal glow behind text */}
          <div className="absolute inset-0 blur-3xl opacity-10 bg-teal pointer-events-none" />
        </motion.div>

        {/* Sub-wordmark */}
        <motion.p
          className="font-ui font-light text-white/40 text-base tracking-[0.6em] uppercase -mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          Aesthetics
        </motion.p>

        {/* Teal hairline separator */}
        <motion.div
          className="w-24 h-px bg-teal mt-10 mb-10"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          style={{ transformOrigin: 'center' }}
        />

        {/* Touch prompt */}
        <motion.p
          className="font-ui text-white/25 text-[11px] tracking-[0.5em] uppercase"
          animate={{ opacity: [0.25, 0.6, 0.25] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Touch to enter
        </motion.p>
      </div>

      {/* Bottom info strip */}
      <motion.div
        className="absolute bottom-8 left-0 right-0 flex justify-between px-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <p className="font-ui text-white/15 text-[10px] tracking-widest uppercase">
          Scottish Aesthetics Conference
        </p>
        <p className="font-ui text-white/15 text-[10px] tracking-widest uppercase">
          sironaaesthetics.co.uk
        </p>
      </motion.div>
    </div>
  )
}
