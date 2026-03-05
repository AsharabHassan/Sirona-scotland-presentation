'use client'

import { motion } from 'framer-motion'
import { PILLAR_ICONS } from '@/content/content'

const descriptions = {
  marketing: 'Google & Meta campaigns optimised 24/7 in real time.',
  creative: 'On-brand ad content generated at machine speed.',
  sales: 'Every lead answered in under 10 seconds, day or night.',
}

export default function IntroScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left panel */}
      <motion.div
        className="relative z-10 flex flex-col justify-center pl-16 pr-12 w-[38%] flex-shrink-0"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-3">
          Introducing
        </p>
        <h1 className="font-display text-[72px] font-light text-white leading-[0.95] tracking-tight">
          The<br />
          <span className="italic text-teal">Sirona</span><br />
          Platform
        </h1>
        <p className="font-ui text-white/40 text-base mt-6 leading-relaxed max-w-xs">
          Three AI agent systems working around the clock to grow your aesthetic clinic.
        </p>

        {/* Vertical teal accent */}
        <motion.div
          className="absolute right-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-teal/40 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </motion.div>

      {/* Right panel — pillar cards */}
      <div className="relative z-10 flex-1 flex flex-col gap-5 pr-16 pl-12">
        {PILLAR_ICONS.map((pillar, i) => (
          <motion.div
            key={pillar.id}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-7 py-5 backdrop-blur-sm hover:border-teal/30 hover:bg-white/[0.05] transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center text-2xl flex-shrink-0">
              {pillar.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-ui text-teal text-xs font-semibold tracking-widest">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl font-medium text-white">{pillar.label}</h3>
              </div>
              <p className="font-ui text-white/40 text-sm leading-relaxed">
                {descriptions[pillar.id as keyof typeof descriptions]}
              </p>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-teal opacity-60 flex-shrink-0" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
