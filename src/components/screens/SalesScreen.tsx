'use client'

import { motion } from 'framer-motion'
import { SALES_CHAT_MESSAGES } from '@/content/content'
import { useEffect, useState } from 'react'
import { SalesIcon } from '@/components/ui/Icons'

const STATS = [
  { value: '<10s', label: 'Lead response time' },
  { value: '24/7', label: 'Always available' },
  { value: '100%', label: 'Leads contacted' },
]

const FEATURES = ['Books consultations', 'Collects deposits', 'Re-engages dormant clients', 'Post-treatment follow-up']

export default function SalesScreen() {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    setVisibleCount(0)
    const timers = SALES_CHAT_MESSAGES.map((msg, i) =>
      setTimeout(() => setVisibleCount(i + 1), msg.delay + 600)
    )
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left */}
      <motion.div
        className="relative z-10 pl-16 pr-10 w-[46%] flex-shrink-0 flex flex-col justify-center"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0">
            <SalesIcon className="w-4 h-4 text-teal" />
          </div>
          <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 03 — Sales</p>
        </div>

        {/* Hero stat */}
        <div className="relative mb-2">
          <p className="font-display font-light text-teal leading-none"
            style={{ fontSize: 'clamp(80px, 12vw, 120px)' }}>
            &lt;10s
          </p>
          <div className="absolute inset-0 blur-[60px] opacity-15 bg-teal pointer-events-none" />
        </div>
        <p className="font-ui text-white/40 text-sm tracking-widest uppercase mb-6">
          Lead Response Time
        </p>

        <h2 className="font-display text-[32px] font-light text-white italic leading-tight mb-6">
          Every lead answered before your competitor even sees it.
        </h2>

        {/* Feature list */}
        <div className="space-y-2">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-1 rounded-full bg-teal flex-shrink-0" />
              <span className="font-ui text-white/50 text-sm">{f}</span>
            </motion.div>
          ))}
        </div>

        {/* Mini stats row */}
        <div className="flex gap-6 mt-8 pt-6 border-t border-white/[0.06]">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
            >
              <p className="font-display text-2xl text-white/80">{s.value}</p>
              <p className="font-ui text-white/25 text-xs">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right — chat UI */}
      <motion.div
        className="relative z-10 flex-1 flex items-center justify-center pr-16"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {/* Phone frame */}
        <div className="w-80 bg-navy-light border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
          style={{ boxShadow: '0 0 60px rgba(0,180,216,0.1), 0 40px 80px rgba(0,0,0,0.5)' }}>
          {/* Status bar */}
          <div className="px-6 pt-4 pb-3 flex justify-between items-center border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              <p className="font-ui text-teal text-xs font-semibold tracking-wider">AI Agent · Live</p>
            </div>
            <p className="font-ui text-white/20 text-[10px]">sirona.ai</p>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 min-h-[320px] flex flex-col justify-end">
            {SALES_CHAT_MESSAGES.slice(0, visibleCount).map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35 }}
                className={`flex ${msg.from === 'lead' ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed font-ui ${
                  msg.from === 'lead'
                    ? 'bg-white/[0.06] text-white/70 rounded-tl-sm'
                    : 'bg-teal text-navy font-medium rounded-tr-sm'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Response time badge */}
          {visibleCount >= 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="px-4 pb-4 border-t border-white/[0.04] pt-2"
            >
              <p className="font-ui text-white/20 text-[10px] text-center tracking-wider">
                ⚡ Responded in 8 seconds
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
