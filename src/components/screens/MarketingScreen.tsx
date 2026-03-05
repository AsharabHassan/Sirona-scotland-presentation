'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { MARKETING_METRICS } from '@/content/content'
import { MarketingIcon } from '@/components/ui/Icons'

function MetricCounter({ label, value, prefix = '', suffix = '', direction = 'up' }: {
  label: string; value: number; prefix?: string; suffix?: string; direction?: 'up' | 'down'
}) {
  const count = useMotionValue(direction === 'down' ? value * 3 : 0)
  const rounded = useTransform(count, (v) => {
    const f = Number.isInteger(value) ? Math.round(v) : v.toFixed(2)
    return `${prefix}${f}${suffix}`
  })
  useEffect(() => {
    const controls = animate(count, value, { duration: 2.5, ease: 'easeOut' })
    return controls.stop
  }, [count, value])
  return <motion.span>{rounded}</motion.span>
}

const PLATFORMS = [
  { name: 'Google Ads', spend: '£24,200', roas: '9.1×', status: 'optimising' },
  { name: 'Meta Ads', spend: '£23,120', roas: '7.8×', status: 'optimising' },
]

export default function MarketingScreen() {
  const [activeTab, setActiveTab] = useState<'overview' | 'platforms'>('overview')
  const [hero, ...rest] = MARKETING_METRICS

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left — hero metric */}
      <motion.div
        className="relative z-10 pl-16 pr-12 flex flex-col justify-center w-[48%] flex-shrink-0"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
            <MarketingIcon className="w-4 h-4 text-teal" />
          </div>
          <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 01 — Marketing</p>
        </div>

        <div className="relative mb-2">
          <p className="font-display font-light leading-none text-teal"
            style={{ fontSize: 'clamp(90px, 14vw, 140px)' }}>
            <MetricCounter {...hero} />
          </p>
          <div className="absolute inset-0 blur-[80px] opacity-15 bg-teal pointer-events-none" />
        </div>
        <p className="font-ui text-white/40 text-sm tracking-[0.3em] uppercase mt-1 mb-6">{hero.label}</p>

        <h2 className="font-display text-[32px] font-light text-white italic leading-tight max-w-sm mb-6">
          Optimised 24/7, Without Lifting a Finger
        </h2>

        {/* Tab switcher */}
        <div className="flex gap-1 p-1 bg-white/[0.04] rounded-xl border border-white/[0.06] w-fit">
          {(['overview', 'platforms'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-ui text-xs px-4 py-2 rounded-lg tracking-wider uppercase transition-all ${
                activeTab === tab
                  ? 'bg-teal text-navy font-semibold'
                  : 'text-white/30 hover:text-white/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Right — dynamic panel */}
      <div className="relative z-10 flex-1 flex flex-col gap-4 pr-16">
        {activeTab === 'overview' ? (
          <>
            {rest.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12, duration: 0.5 }}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-7 py-5 backdrop-blur-sm hover:border-teal/20 transition-colors"
              >
                <p className="font-ui text-white/30 text-xs tracking-widest uppercase mb-2">{m.label}</p>
                <p className="font-display text-white/90 font-light" style={{ fontSize: 'clamp(32px, 4vw, 48px)' }}>
                  <MetricCounter {...m} />
                </p>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-2 mt-1"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              <p className="font-ui text-white/25 text-xs tracking-wider">Live optimising now</p>
            </motion.div>
          </>
        ) : (
          <>
            {PLATFORMS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12 }}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-7 py-6 backdrop-blur-sm"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-ui text-white/80 text-sm font-medium">{p.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                      <p className="font-ui text-teal text-xs">{p.status}</p>
                    </div>
                  </div>
                  <span className="font-display text-teal text-3xl">{p.roas}</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/[0.05]">
                  <p className="font-ui text-white/30 text-xs">Monthly Spend</p>
                  <p className="font-ui text-white/60 text-sm font-medium">{p.spend}</p>
                </div>
                {/* Animated progress bar */}
                <div className="mt-3 h-px bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-teal/50 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${50 + i * 15}%` }}
                    transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
