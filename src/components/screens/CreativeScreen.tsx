'use client'

import { motion } from 'framer-motion'

const CREATIVES = [
  { label: 'IV Drip Campaign', tag: 'Video', time: '2.3s', size: 'tall', accent: 'from-teal/20' },
  { label: 'Skin Treatment', tag: 'Carousel', time: '1.8s', size: 'normal', accent: 'from-purple-900/30' },
  { label: 'PB Serum Launch', tag: 'Story', time: '3.1s', size: 'normal', accent: 'from-blue-900/30' },
  { label: 'Re-engagement', tag: 'Static', time: '1.2s', size: 'normal', accent: 'from-teal/10' },
  { label: 'Consultation Offer', tag: 'Video', time: '2.7s', size: 'tall', accent: 'from-indigo-900/30' },
  { label: 'Summer Campaign', tag: 'Reel', time: '2.0s', size: 'normal', accent: 'from-teal/15' },
]

export default function CreativeScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left — copy */}
      <motion.div
        className="relative z-10 pl-16 w-[36%] flex-shrink-0 flex flex-col justify-center pr-8"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-4">
          AI Agent 02 — Creative
        </p>
        <h2 className="font-display text-[52px] font-light text-white leading-tight">
          Content at<br />
          <span className="italic text-teal">Machine Speed</span>
        </h2>
        <p className="font-ui text-white/40 text-base mt-5 leading-relaxed max-w-xs">
          On-brand ad creatives produced in seconds — no shoot required. Volume and quality that outpaces any agency.
        </p>

        <div className="mt-8 flex flex-col gap-2">
          {['Google Ads', 'Meta Ads', 'Instagram Reels', 'Story Ads'].map((ch, i) => (
            <motion.div
              key={ch}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="flex items-center gap-2"
            >
              <div className="w-1 h-1 rounded-full bg-teal/50" />
              <span className="font-ui text-white/35 text-sm">{ch}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right — creative grid */}
      <div className="relative z-10 flex-1 pr-12 pl-6 grid grid-cols-3 grid-rows-2 gap-3 h-[calc(100%-120px)]">
        {CREATIVES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`bg-gradient-to-b ${c.accent} to-navy-light border border-white/[0.07] rounded-xl p-4 flex flex-col justify-between backdrop-blur-sm hover:border-teal/25 transition-all`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-ui text-teal text-[10px] font-semibold tracking-widest uppercase border border-teal/30 rounded-full px-2 py-0.5">
                {c.tag}
              </span>
              <span className="font-ui text-white/20 text-[10px]">{c.time}</span>
            </div>
            <div className="flex-1 flex items-center justify-center opacity-20">
              <div className="w-8 h-8 rounded-lg border border-white/30" />
            </div>
            <p className="font-display text-white/70 text-sm font-light mt-2">{c.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
