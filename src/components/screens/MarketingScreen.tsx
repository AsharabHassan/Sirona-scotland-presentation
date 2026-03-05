'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { MARKETING_METRICS } from '@/content/content'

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

export default function MarketingScreen() {
  const [hero, ...rest] = MARKETING_METRICS
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      {/* Left — hero metric */}
      <motion.div
        className="relative z-10 pl-16 pr-12 flex flex-col justify-center w-[50%] flex-shrink-0"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-6">
          AI Agent 01 — Marketing
        </p>
        <div className="relative">
          <p className="font-display font-light leading-none text-teal"
            style={{ fontSize: 'clamp(100px, 16vw, 160px)' }}>
            <MetricCounter {...hero} />
          </p>
          <div className="absolute inset-0 blur-[80px] opacity-20 bg-teal pointer-events-none" />
        </div>
        <p className="font-ui text-white/40 text-sm tracking-[0.3em] uppercase mt-2 mb-8">
          {hero.label}
        </p>
        <h2 className="font-display text-[36px] font-light text-white leading-tight italic max-w-sm">
          Optimised 24/7, Without Lifting a Finger
        </h2>

        {/* Live indicator */}
        <div className="flex items-center gap-2 mt-6">
          <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          <p className="font-ui text-white/30 text-xs tracking-wider">Live optimising now</p>
        </div>
      </motion.div>

      {/* Right — secondary metrics */}
      <div className="relative z-10 flex-1 flex flex-col gap-4 pr-16">
        {rest.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-7 py-5 backdrop-blur-sm"
          >
            <p className="font-ui text-white/30 text-xs tracking-widest uppercase mb-2">{m.label}</p>
            <p className="font-display text-white/90 font-light"
              style={{ fontSize: 'clamp(36px, 5vw, 52px)' }}>
              <MetricCounter {...m} />
            </p>
          </motion.div>
        ))}

        {/* Platforms */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex gap-3 mt-2"
        >
          {['Google Ads', 'Meta Ads'].map(p => (
            <span key={p} className="font-ui text-xs text-teal/70 border border-teal/20 rounded-full px-4 py-1.5 tracking-wider">
              {p}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
