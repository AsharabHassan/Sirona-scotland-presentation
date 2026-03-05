'use client'

import { motion } from 'framer-motion'

const MOCK_CREATIVES = [
  { bg: 'from-teal/20 to-navy', label: 'IV Drip Campaign', tag: 'Video Ad', time: '2.3s' },
  { bg: 'from-purple-900/40 to-navy', label: 'Skin Treatment', tag: 'Carousel Ad', time: '1.8s' },
  { bg: 'from-teal/10 to-navy-light', label: 'PB Serum Launch', tag: 'Story Ad', time: '3.1s' },
  { bg: 'from-blue-900/40 to-navy', label: 'Re-engagement', tag: 'Static Ad', time: '1.2s' },
  { bg: 'from-teal/15 to-navy', label: 'Consultation Offer', tag: 'Video Ad', time: '2.7s' },
  { bg: 'from-indigo-900/40 to-navy', label: 'Summer Campaign', tag: 'Reel Ad', time: '2.0s' },
]

export default function CreativeScreen() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3 uppercase">
          AI Agent 02
        </p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Scroll-Stopping Content.<br />
          <span className="text-teal">Without the Shoot.</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 max-w-2xl leading-relaxed">
          Our creative AI produces on-brand ad content at a volume and speed your competitors simply cannot match.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 max-w-4xl">
        {MOCK_CREATIVES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
            className={`bg-gradient-to-br ${c.bg} border border-teal/20 rounded-2xl p-5 flex flex-col gap-3`}
          >
            <div className="bg-white/5 rounded-xl h-24 flex items-center justify-center">
              <span className="text-3xl">✨</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{c.label}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-teal text-xs font-bold">{c.tag}</span>
                <span className="text-white/30 text-xs">{c.time} to generate</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
