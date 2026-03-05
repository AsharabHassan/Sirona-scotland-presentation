'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { PILLAR_ICONS } from '@/content/content'
import { MarketingIcon, CreativeIcon, SalesIcon } from '@/components/ui/Icons'
import { useState } from 'react'

const ICON_MAP = {
  marketing: MarketingIcon,
  creative: CreativeIcon,
  sales: SalesIcon,
}

const DESCRIPTIONS = {
  marketing: {
    short: 'Google & Meta campaigns optimised 24/7 in real time.',
    detail: 'Our AI monitors every click, impression, and conversion — adjusting bids and audiences in real time, around the clock. No human team can match this speed or precision.',
    stats: ['8.4× average ROAS', '£3.20 avg. cost per lead', '24/7 optimisation'],
  },
  creative: {
    short: 'On-brand ad content generated at machine speed.',
    detail: 'From video scripts to static ads — our creative AI generates scroll-stopping content tailored to your clinic and audience, in seconds. No shoot, no agency, no wait.',
    stats: ['Videos in under 3s', 'Unlimited variations', 'On-brand every time'],
  },
  sales: {
    short: 'Every lead answered in under 10 seconds, day or night.',
    detail: 'Text, call, or email — your AI sales agent responds instantly, books consultations, collects deposits, re-engages dormant clients, and follows up post-treatment automatically.',
    stats: ['<10s response time', '24/7 availability', '100% leads contacted'],
  },
}

export default function IntroScreen() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left panel */}
      <motion.div
        className="relative z-10 flex flex-col justify-center pl-16 pr-12 w-[36%] flex-shrink-0"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-3">Introducing</p>
        <h1 className="font-display text-[68px] font-light text-white leading-[0.95] tracking-tight">
          The<br />
          <span className="italic text-teal">Sirona</span><br />
          Platform
        </h1>
        <p className="font-ui text-white/40 text-base mt-6 leading-relaxed">
          Three AI agent systems working around the clock to grow your aesthetic clinic.
        </p>
        <p className="font-ui text-white/20 text-sm mt-4 italic">
          Tap a pillar to explore →
        </p>

        <motion.div
          className="absolute right-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-teal/30 to-transparent"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </motion.div>

      {/* Right panel — interactive pillar cards */}
      <div className="relative z-10 flex-1 flex flex-col gap-4 pr-16 pl-12">
        {PILLAR_ICONS.map((pillar, i) => {
          const IconComponent = ICON_MAP[pillar.id as keyof typeof ICON_MAP]
          const info = DESCRIPTIONS[pillar.id as keyof typeof DESCRIPTIONS]
          const isActive = active === pillar.id

          return (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActive(isActive ? null : pillar.id)}
              className={`relative border rounded-2xl px-7 py-5 cursor-pointer transition-all duration-300 overflow-hidden ${
                isActive
                  ? 'border-teal/40 bg-teal/[0.06]'
                  : 'border-white/[0.07] bg-white/[0.02] hover:border-teal/20 hover:bg-white/[0.04]'
              }`}
            >
              {/* Background glow when active */}
              {isActive && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-teal/5 to-transparent pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}

              <div className="flex items-center gap-5 relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  isActive ? 'bg-teal/20 border border-teal/40' : 'bg-white/[0.04] border border-white/10'
                }`}>
                  <IconComponent className={`w-6 h-6 transition-colors duration-300 ${isActive ? 'text-teal' : 'text-white/40'}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-0.5">
                    <span className={`font-ui text-xs font-semibold tracking-widest transition-colors ${isActive ? 'text-teal' : 'text-teal/50'}`}>
                      0{i + 1}
                    </span>
                    <h3 className={`font-display text-xl font-medium transition-colors ${isActive ? 'text-white' : 'text-white/80'}`}>
                      {pillar.label}
                    </h3>
                  </div>
                  <p className="font-ui text-white/40 text-sm">{info.short}</p>
                </div>

                <motion.div
                  animate={{ rotate: isActive ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className={`w-5 h-5 flex-shrink-0 transition-colors ${isActive ? 'text-teal' : 'text-white/20'}`}
                >
                  <svg viewBox="0 0 20 20" fill="none">
                    <path d="M10 4 L10 16M4 10 L16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </motion.div>
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 pt-5 border-t border-teal/10 relative z-10">
                      <p className="font-ui text-white/60 text-sm leading-relaxed mb-4">{info.detail}</p>
                      <div className="flex gap-4 flex-wrap">
                        {info.stats.map((stat) => (
                          <span key={stat} className="font-ui text-xs text-teal/80 border border-teal/20 rounded-full px-3 py-1 bg-teal/5">
                            {stat}
                          </span>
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
  )
}
