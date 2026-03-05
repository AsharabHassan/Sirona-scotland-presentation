'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { PILLAR_ICONS, UK_MARKET_STATS } from '@/content/content'
import { MarketingIcon, CreativeIcon, SalesIcon } from '@/components/ui/Icons'
import { useState } from 'react'

const ICON_MAP = {
  marketing: MarketingIcon,
  creative: CreativeIcon,
  sales: SalesIcon,
}

const PILLAR_DATA = {
  marketing: {
    short: 'Google & Meta campaigns optimised 24/7 in real time.',
    detail: 'Our AI monitors every click, impression, and conversion across your Google and Meta campaigns — adjusting bids, reallocating budget, and refining audiences in real time. No human team can match this speed or precision.',
    stats: ['45% ROAS improvement', '22% better Meta performance', '13 hrs saved per week'],
    highlight: '45%',
    highlightLabel: 'avg. ROAS lift',
  },
  creative: {
    short: 'On-brand ad content generated at machine speed.',
    detail: 'From video scripts to static ads and Instagram reels — our creative AI generates scroll-stopping content tailored to your clinic in seconds. No shoot, no agency, no delays. 70–90% cheaper than traditional production.',
    stats: ['80% faster than traditional', '90% cost reduction vs agency', 'Unlimited variations'],
    highlight: '90%',
    highlightLabel: 'cheaper than agency',
  },
  sales: {
    short: 'Every lead answered in under 10 seconds, day or night.',
    detail: 'The average business takes 29 hours to respond to a lead. Your AI agent responds in under 10 seconds — making you 21× more likely to close. It books consultations, collects deposits, and re-engages dormant clients automatically.',
    stats: ['21× more likely to close', '78% of customers buy first-responder', '<10s response time'],
    highlight: '21×',
    highlightLabel: 'more likely to close',
  },
}

export default function IntroScreen() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Scrollable content wrapper */}
      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center">

          {/* Left panel */}
          <motion.div
            className="relative z-10 flex flex-col justify-center px-5 pt-8 md:pl-16 md:pr-10 w-full md:w-[38%] md:flex-shrink-0"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-3">Introducing</p>
            <h1 className="font-display font-light text-white leading-[0.95] tracking-tight" style={{ fontSize: 'clamp(36px, 7vw, 64px)' }}>
              The<br /><span className="italic text-teal">Sirona</span><br />Platform
            </h1>
            <p className="font-ui text-white/40 text-sm mt-4 leading-relaxed">
              Three AI agent systems working around the clock. Tap each to explore.
            </p>

            {/* UK Market stat box */}
            <div className="mt-6 p-4 border border-white/[0.07] rounded-2xl bg-white/[0.02]">
              <p className="font-ui text-white/25 text-[10px] tracking-widest uppercase mb-3">UK Aesthetics Market</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="font-display text-teal" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>{UK_MARKET_STATS.marketValue}</p>
                  <p className="font-ui text-white/30 text-xs mt-0.5">Market Value 2024</p>
                </div>
                <div>
                  <p className="font-display text-teal" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>{UK_MARKET_STATS.growth}</p>
                  <p className="font-ui text-white/30 text-xs mt-0.5">Annual Growth</p>
                </div>
                <div>
                  <p className="font-display text-white/70" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>{UK_MARKET_STATS.procedures}</p>
                  <p className="font-ui text-white/30 text-xs mt-0.5">Procedures in 2025</p>
                </div>
                <div>
                  <p className="font-display text-white/70" style={{ fontSize: 'clamp(22px, 3vw, 30px)' }}>{UK_MARKET_STATS.touchpoints}</p>
                  <p className="font-ui text-white/30 text-xs mt-0.5">Touchpoints to book</p>
                </div>
              </div>
            </div>

            {/* Divider — desktop only */}
            <motion.div
              className="hidden md:block absolute right-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-teal/30 to-transparent"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </motion.div>

          {/* Right panel — interactive pillar cards */}
          <div className="relative z-10 flex-1 flex flex-col gap-3 px-5 pt-4 pb-4 md:pr-16 md:pl-10 md:pt-0 w-full">
            {PILLAR_ICONS.map((pillar, i) => {
              const IconComponent = ICON_MAP[pillar.id as keyof typeof ICON_MAP]
              const info = PILLAR_DATA[pillar.id as keyof typeof PILLAR_DATA]
              const isActive = active === pillar.id

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                  onClick={() => setActive(isActive ? null : pillar.id)}
                  className={`relative border rounded-2xl px-5 py-4 cursor-pointer transition-all duration-300 overflow-hidden ${
                    isActive ? 'border-teal/40 bg-teal/[0.05]' : 'border-white/[0.07] bg-white/[0.02] hover:border-teal/20'
                  }`}
                >
                  {isActive && (
                    <motion.div className="absolute inset-0 bg-gradient-to-r from-teal/5 to-transparent pointer-events-none"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
                  )}

                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isActive ? 'bg-teal/20 border border-teal/40' : 'bg-white/[0.04] border border-white/10'
                    }`}>
                      <IconComponent className={`w-5 h-5 transition-colors ${isActive ? 'text-teal' : 'text-white/40'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className={`font-ui text-xs font-semibold tracking-widest ${isActive ? 'text-teal' : 'text-teal/40'}`}>0{i+1}</span>
                        <h3 className={`font-display text-xl font-medium ${isActive ? 'text-white' : 'text-white/80'}`}>{pillar.label}</h3>
                        {isActive && (
                          <span className="ml-auto font-display text-teal text-lg font-light">{info.highlight}
                            <span className="font-ui text-white/30 text-xs ml-1">{info.highlightLabel}</span>
                          </span>
                        )}
                      </div>
                      <p className="font-ui text-white/35 text-xs">{info.short}</p>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-teal' : 'text-white/15'}`}
                    >
                      <svg viewBox="0 0 16 16" fill="none"><path d="M8 2 L8 14M2 8 L14 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden relative z-10"
                      >
                        <div className="mt-4 pt-4 border-t border-teal/10">
                          <p className="font-ui text-white/55 text-sm leading-relaxed mb-3">{info.detail}</p>
                          <div className="flex gap-2 flex-wrap">
                            {info.stats.map((s) => (
                              <span key={s} className="font-ui text-xs text-teal/80 border border-teal/20 rounded-full px-3 py-1 bg-teal/5">{s}</span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

        </div>
      </div>
    </div>
  )
}
