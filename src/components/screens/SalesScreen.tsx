'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { SALES_CHAT_MESSAGES, SALES_STATS } from '@/content/content'
import { useEffect, useState } from 'react'
import { SalesIcon } from '@/components/ui/Icons'

export default function SalesScreen() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [tab, setTab] = useState<'demo' | 'proof' | 'roi'>('demo')

  useEffect(() => {
    if (tab !== 'demo') return
    setVisibleCount(0)
    const timers = SALES_CHAT_MESSAGES.map((msg, i) =>
      setTimeout(() => setVisibleCount(i + 1), msg.delay + 600)
    )
    return () => timers.forEach(clearTimeout)
  }, [tab])

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center">

          {/* Left */}
          <motion.div
            className="relative z-10 px-5 pt-8 md:pl-16 md:pr-10 w-full md:w-[46%] md:flex-shrink-0 flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0">
                <SalesIcon className="w-4 h-4 text-teal" />
              </div>
              <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 03 — Sales</p>
            </div>

            <div className="relative mb-1">
              <p className="font-display font-light text-teal leading-none" style={{ fontSize: 'clamp(56px, 11vw, 110px)' }}>
                &lt;10s
              </p>
              <div className="absolute inset-0 blur-[60px] opacity-15 bg-teal pointer-events-none" />
            </div>
            <p className="font-ui text-white/35 text-xs tracking-widest uppercase mb-4">Every lead. Every time.</p>

            <h2 className="font-display font-light text-white italic leading-tight mb-2" style={{ fontSize: 'clamp(16px, 2.5vw, 26px)' }}>
              &ldquo;78% of customers buy from the company that responds first.&rdquo;
            </h2>
            <p className="font-ui text-white/20 text-xs mb-4">— Vendasta Research</p>

            {/* Shocking stat */}
            <div className="p-4 border border-red-900/40 bg-red-900/10 rounded-2xl mb-5">
              <div className="flex items-start gap-3">
                <p className="font-display text-red-400 font-light flex-shrink-0" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>63%</p>
                <p className="font-ui text-white/50 text-sm leading-relaxed">of businesses <span className="text-red-400 font-medium">never respond</span> to web leads at all. The average response time is <span className="text-white/70">29 hours</span>.</p>
              </div>
              <p className="font-ui text-white/15 text-[10px] mt-2">Source: RevenueHero / Prospeo</p>
            </div>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-white/[0.03] rounded-xl border border-white/[0.06] w-fit">
              {(['demo', 'proof', 'roi'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`font-ui text-[10px] px-3 py-1.5 rounded-lg tracking-wider uppercase transition-all ${
                    tab === t ? 'bg-teal text-navy font-semibold' : 'text-white/30 hover:text-white/60'
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — dynamic */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-5 pt-4 pb-4 md:pr-16 w-full">
            <AnimatePresence mode="wait">
              {tab === 'demo' && (
                <motion.div key="demo" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}
                  className="w-full max-w-sm bg-navy-light border border-white/10 rounded-[28px] overflow-hidden"
                  style={{ boxShadow: '0 0 60px rgba(0,180,216,0.08), 0 40px 80px rgba(0,0,0,0.5)' }}>
                  <div className="px-6 pt-4 pb-3 flex justify-between items-center border-b border-white/[0.05]">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                      <p className="font-ui text-teal text-xs font-semibold">AI Agent · Live</p>
                    </div>
                    <p className="font-ui text-white/15 text-[9px]">Sirona Aesthetics</p>
                  </div>
                  <div className="p-4 space-y-3 min-h-[260px] flex flex-col justify-end">
                    {SALES_CHAT_MESSAGES.slice(0, visibleCount).map((msg, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
                        className={`flex ${msg.from === 'lead' ? 'justify-start' : 'justify-end'}`}>
                        <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed font-ui ${
                          msg.from === 'lead' ? 'bg-white/[0.06] text-white/65 rounded-tl-sm' : 'bg-teal text-navy font-medium rounded-tr-sm'
                        }`}>{msg.text}</div>
                      </motion.div>
                    ))}
                  </div>
                  {visibleCount >= 2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 pb-4 border-t border-white/[0.04] pt-2">
                      <p className="font-ui text-white/20 text-[10px] text-center">&#9889; Responded in 8 seconds</p>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {tab === 'proof' && (
                <motion.div key="proof" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  className="w-full flex flex-col gap-3">
                  {SALES_STATS.map((s, i) => (
                    <motion.div key={s.value}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 flex items-center gap-4">
                      <p className="font-display text-teal font-light flex-shrink-0 w-20 text-right" style={{ fontSize: 'clamp(22px, 3vw, 36px)' }}>{s.value}</p>
                      <div className="w-px h-8 bg-white/10 flex-shrink-0" />
                      <div>
                        <p className="font-ui text-white/60 text-sm leading-relaxed">{s.label}</p>
                        <p className="font-ui text-white/20 text-[10px] mt-0.5">Source: {s.source}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {tab === 'roi' && (
                <motion.div key="roi" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  className="w-full flex flex-col gap-3">
                  {[
                    { stat: '21×', desc: 'more likely to qualify a lead responding in 5 minutes vs 30 minutes', source: 'MIT / Harvard Business Review', color: 'text-teal' },
                    { stat: '391%', desc: 'more conversions when a lead is contacted within 1 minute of enquiring', source: 'Setter AI', color: 'text-teal' },
                    { stat: '670%', desc: 'ROI documented from AI-powered conversational lead management', source: 'Forrester / Drift', color: 'text-teal' },
                    { stat: '300–600%', desc: 'ROI from systematic AI-driven dormant client reactivation programs', source: 'BoldTrail Research', color: 'text-white/60' },
                  ].map((item, i) => (
                    <motion.div key={item.stat}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 flex items-center gap-4">
                      <p className={`font-display font-light flex-shrink-0 w-24 text-right ${item.color}`} style={{ fontSize: 'clamp(18px, 2.5vw, 30px)' }}>{item.stat}</p>
                      <div className="w-px h-8 bg-white/10 flex-shrink-0" />
                      <div>
                        <p className="font-ui text-white/60 text-sm leading-relaxed">{item.desc}</p>
                        <p className="font-ui text-white/20 text-[10px] mt-0.5">Source: {item.source}</p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  )
}
