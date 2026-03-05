'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CreativeIcon } from '@/components/ui/Icons'

const CREATIVES = [
  { label: 'IV Drip Campaign', tag: 'Video Ad', time: '2.3s', channel: 'Meta', accent: 'from-teal/20', desc: 'High-converting video for Instagram feed' },
  { label: 'Skin Treatment', tag: 'Carousel', time: '1.8s', channel: 'Google', accent: 'from-purple-900/30', desc: 'Before/after treatment carousel' },
  { label: 'PB Serum Launch', tag: 'Story', time: '3.1s', channel: 'Instagram', accent: 'from-blue-900/30', desc: 'Vertical story ad with product reveal' },
  { label: 'Re-engagement', tag: 'Static', time: '1.2s', channel: 'Meta', accent: 'from-teal/10', desc: 'Retargeting ad for past enquiries' },
  { label: 'Consultation Offer', tag: 'Video', time: '2.7s', channel: 'Google', accent: 'from-indigo-900/30', desc: 'Offer-led video with CTA overlay' },
  { label: 'Summer Campaign', tag: 'Reel', time: '2.0s', channel: 'Instagram', accent: 'from-teal/15', desc: 'Seasonal reel with trending audio' },
]

export default function CreativeScreen() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left — copy */}
      <motion.div
        className="relative z-10 pl-16 w-[34%] flex-shrink-0 flex flex-col justify-center pr-8"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
            <CreativeIcon className="w-4 h-4 text-teal" />
          </div>
          <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 02 — Creative</p>
        </div>
        <h2 className="font-display text-[50px] font-light text-white leading-tight">
          Content at<br /><span className="italic text-teal">Machine Speed</span>
        </h2>
        <p className="font-ui text-white/40 text-base mt-5 leading-relaxed">
          On-brand creatives in seconds — no shoot, no agency, no wait.
        </p>

        <div className="mt-8 p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl">
          <p className="font-ui text-white/25 text-xs tracking-widest uppercase mb-3">Generated today</p>
          <div className="space-y-2">
            {[['Video Ads', '14'], ['Carousel Ads', '8'], ['Story Ads', '22'], ['Static Ads', '31']].map(([type, count]) => (
              <div key={type} className="flex justify-between items-center">
                <span className="font-ui text-white/40 text-xs">{type}</span>
                <span className="font-display text-teal text-lg">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="font-ui text-white/20 text-xs mt-4 italic">Hover a card to preview</p>
      </motion.div>

      {/* Right — interactive grid */}
      <div className="relative z-10 flex-1 pr-12 pl-6 grid grid-cols-3 grid-rows-2 gap-3 h-[calc(100%-120px)]">
        {CREATIVES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
            onMouseEnter={() => setHovered(c.label)}
            onMouseLeave={() => setHovered(null)}
            onTouchStart={() => setHovered(hovered === c.label ? null : c.label)}
            className={`bg-gradient-to-b ${c.accent} to-navy-light border rounded-xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-300 ${
              hovered === c.label
                ? 'border-teal/40 scale-[1.02]'
                : 'border-white/[0.07] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-ui text-teal text-[10px] font-semibold tracking-widest uppercase border border-teal/30 rounded-full px-2 py-0.5">
                {c.tag}
              </span>
              <span className="font-ui text-white/20 text-[10px]">{c.channel}</span>
            </div>

            <div className="flex-1 flex items-center justify-center py-3">
              <AnimatePresence mode="wait">
                {hovered === c.label ? (
                  <motion.p
                    key="desc"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="font-ui text-white/60 text-xs text-center leading-relaxed"
                  >
                    {c.desc}
                  </motion.p>
                ) : (
                  <motion.div
                    key="icon"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center"
                  >
                    <div className="w-3 h-3 rounded-sm border border-white/20" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-end justify-between">
              <p className="font-display text-white/70 text-sm font-light">{c.label}</p>
              <span className="font-ui text-white/20 text-[10px]">{c.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
