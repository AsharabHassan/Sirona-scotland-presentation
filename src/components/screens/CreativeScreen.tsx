'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CreativeIcon } from '@/components/ui/Icons'
import { CREATIVE_STATS } from '@/content/content'

const CREATIVES = [
  { label: 'IV Drip Campaign', tag: 'Video Ad', time: '2.3s', channel: 'Meta', accent: 'from-teal/20', desc: 'High-converting video for Instagram feed targeting women 28–45' },
  { label: 'Skin Treatment', tag: 'Carousel', time: '1.8s', channel: 'Google', accent: 'from-purple-900/30', desc: 'Before/after treatment carousel driving consultation bookings' },
  { label: 'PB Serum Launch', tag: 'Story', time: '3.1s', channel: 'Instagram', accent: 'from-blue-900/30', desc: 'Vertical story ad with product close-up and CTA swipe-up' },
  { label: 'Re-engagement', tag: 'Static', time: '1.2s', channel: 'Meta', accent: 'from-teal/10', desc: 'Retargeting ad for website visitors and past enquiries' },
  { label: 'Consultation Offer', tag: 'Video', time: '2.7s', channel: 'Google', accent: 'from-indigo-900/30', desc: 'Offer-led video with countdown and limited availability CTA' },
  { label: 'Summer Campaign', tag: 'Reel', time: '2.0s', channel: 'Instagram', accent: 'from-teal/15', desc: 'Trending-format reel with AI voiceover and text overlays' },
]

const COST_COMPARE = [
  { method: 'AI Generation', cost: '£28', time: 'Under 3s', highlight: true },
  { method: 'Freelancer', cost: '£850', time: '3–5 days', highlight: false },
  { method: 'Agency', cost: '£6,400', time: '2–4 weeks', highlight: false },
]

export default function CreativeScreen() {
  const [hovered, setHovered] = useState<string | null>(null)
  const [tab, setTab] = useState<'creatives' | 'cost' | 'proof'>('creatives')

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center">

          {/* Left */}
          <motion.div
            className="relative z-10 px-5 pt-8 md:pl-16 md:pr-8 w-full md:w-[34%] md:flex-shrink-0 flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
                <CreativeIcon className="w-4 h-4 text-teal" />
              </div>
              <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 02 — Creative</p>
            </div>

            <h2 className="font-display font-light text-white leading-tight" style={{ fontSize: 'clamp(28px, 4.5vw, 46px)' }}>
              Content at<br /><span className="italic text-teal">Machine Speed</span>
            </h2>
            <p className="font-ui text-white/40 text-sm mt-4 leading-relaxed">
              On-brand ad creatives in seconds — 90% cheaper than agencies, 80% faster than traditional production.
            </p>

            {/* Key stat */}
            <div className="mt-5 p-4 border border-teal/20 rounded-2xl bg-teal/[0.04]">
              <p className="font-display text-teal font-light" style={{ fontSize: 'clamp(36px, 5vw, 48px)' }}>79%</p>
              <p className="font-ui text-white/50 text-xs mt-1 leading-relaxed">more ad spend is being directed to AI-generated content vs traditional</p>
              <p className="font-ui text-white/20 text-[10px] mt-1">Source: NetInfluencer 2025</p>
            </div>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-white/[0.03] rounded-xl border border-white/[0.06] w-fit mt-5">
              {(['creatives', 'cost', 'proof'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`font-ui text-[10px] px-3 py-1.5 rounded-lg tracking-wider uppercase transition-all ${
                    tab === t ? 'bg-teal text-navy font-semibold' : 'text-white/30 hover:text-white/50'
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <div className="relative z-10 flex-1 px-5 pt-4 pb-4 md:pr-12 md:pl-6 w-full">
            {tab === 'creatives' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3" style={{ minHeight: '280px' }}>
                {CREATIVES.map((c, i) => (
                  <motion.div key={c.label}
                    initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.07 * i, duration: 0.4 }}
                    onMouseEnter={() => setHovered(c.label)}
                    onMouseLeave={() => setHovered(null)}
                    onTouchStart={() => setHovered(hovered === c.label ? null : c.label)}
                    className={`bg-gradient-to-b ${c.accent} to-navy-light border rounded-xl p-3 flex flex-col justify-between cursor-pointer transition-all duration-250 min-h-[120px] ${
                      hovered === c.label ? 'border-teal/40 scale-[1.02]' : 'border-white/[0.07]'
                    }`}>
                    <div className="flex items-center justify-between">
                      <span className="font-ui text-teal text-[9px] font-semibold tracking-widest uppercase border border-teal/25 rounded-full px-2 py-0.5">{c.tag}</span>
                      <span className="font-ui text-white/20 text-[9px]">{c.channel}</span>
                    </div>
                    <div className="flex-1 flex items-center justify-center py-2">
                      <AnimatePresence mode="wait">
                        {hovered === c.label ? (
                          <motion.p key="d" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                            className="font-ui text-white/55 text-[10px] text-center leading-relaxed">{c.desc}</motion.p>
                        ) : (
                          <motion.div key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="w-7 h-7 rounded-lg border border-white/10 flex items-center justify-center">
                            <div className="w-3 h-3 rounded-sm border border-white/15" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="font-display text-white/65 text-xs font-light">{c.label}</p>
                      <span className="font-ui text-teal/40 text-[9px]">{c.time}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
            {tab === 'cost' && (
              <div className="flex flex-col gap-4 justify-center py-4">
                <p className="font-ui text-white/25 text-xs tracking-widest uppercase mb-2">Cost Per Video Ad — Comparison</p>
                {COST_COMPARE.map((item, i) => (
                  <motion.div key={item.method}
                    initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.12 }}
                    className={`border rounded-2xl px-5 py-4 ${item.highlight ? 'border-teal/40 bg-teal/[0.06]' : 'border-white/[0.07] bg-white/[0.02]'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className={`font-ui text-sm font-medium ${item.highlight ? 'text-teal' : 'text-white/60'}`}>{item.method}</p>
                        <p className="font-ui text-white/25 text-xs mt-0.5">{item.time} to produce</p>
                      </div>
                      <p className={`font-display font-light ${item.highlight ? 'text-teal text-4xl' : 'text-white/50 text-3xl'}`}>{item.cost}</p>
                    </div>
                    <div className="h-px bg-white/[0.05] overflow-hidden rounded-full">
                      <motion.div
                        className={`h-full rounded-full ${item.highlight ? 'bg-teal' : 'bg-white/20'}`}
                        initial={{ width: '0%' }}
                        animate={{ width: item.highlight ? '5%' : i === 1 ? '40%' : '100%' }}
                        transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                  className="font-ui text-white/20 text-xs text-center mt-2">
                  70–90% cost saving with AI vs traditional production
                </motion.p>
              </div>
            )}
            {tab === 'proof' && (
              <div className="flex flex-col gap-3 py-4">
                {CREATIVE_STATS.map((s, i) => (
                  <motion.div key={s.value}
                    initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 flex items-center gap-4">
                    <p className="font-display text-teal font-light flex-shrink-0 w-16 text-right" style={{ fontSize: 'clamp(24px, 3vw, 38px)' }}>{s.value}</p>
                    <div className="w-px h-8 bg-white/10 flex-shrink-0" />
                    <div>
                      <p className="font-ui text-white/60 text-sm leading-relaxed">{s.label}</p>
                      <p className="font-ui text-white/20 text-[10px] mt-0.5">Source: {s.source}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
