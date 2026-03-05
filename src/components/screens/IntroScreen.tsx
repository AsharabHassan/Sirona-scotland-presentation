'use client'

import { motion } from 'framer-motion'
import { PILLAR_ICONS } from '@/content/content'

export default function IntroScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-navy px-12 pb-20">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-4 uppercase">
          Introducing
        </p>
        <h1 className="text-6xl font-black text-white tracking-tight leading-tight">
          The Sirona<br />
          <span className="text-teal">AI Platform</span>
        </h1>
        <p className="text-white/50 text-xl mt-6 max-w-xl mx-auto leading-relaxed">
          Three AI agent systems working around the clock to grow your aesthetic clinic — without adding to your team.
        </p>
      </motion.div>

      <div className="flex gap-12 items-center justify-center">
        {PILLAR_ICONS.map((pillar, i) => (
          <motion.div
            key={pillar.id}
            className="flex flex-col items-center gap-4 w-48"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.25 }}
          >
            <motion.div
              className="w-24 h-24 rounded-2xl border border-teal/40 bg-teal/5 flex items-center justify-center text-4xl shadow-lg"
              animate={{
                boxShadow: [
                  '0 0 0px #00B4D800',
                  '0 0 20px #00B4D830',
                  '0 0 0px #00B4D800',
                ],
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 }}
            >
              {pillar.icon}
            </motion.div>
            <p className="text-white font-bold text-center leading-tight">{pillar.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
