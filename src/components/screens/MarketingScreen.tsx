'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { MARKETING_METRICS } from '@/content/content'

interface MetricProps {
  label: string
  value: number
  prefix?: string
  suffix?: string
  direction?: 'up' | 'down'
}

function MetricCounter({ label, value, prefix = '', suffix = '', direction = 'up' }: MetricProps) {
  const count = useMotionValue(direction === 'down' ? value * 3 : 0)
  const rounded = useTransform(count, (v) => {
    const formatted = Number.isInteger(value) ? Math.round(v) : v.toFixed(2)
    return `${prefix}${formatted}${suffix}`
  })

  useEffect(() => {
    const controls = animate(count, value, { duration: 2.5, ease: 'easeOut' })
    return controls.stop
  }, [count, value])

  return (
    <div className="bg-navy-light border border-teal/20 rounded-2xl p-6 flex flex-col gap-2">
      <p className="text-white/50 text-sm font-semibold tracking-wider uppercase">{label}</p>
      <motion.p className="text-teal font-black text-5xl">{rounded}</motion.p>
      <div className="flex items-center gap-2 mt-1">
        <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
        <p className="text-white/30 text-xs">Live optimising</p>
      </div>
    </div>
  )
}

export default function MarketingScreen() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3 uppercase">
          AI Agent 01
        </p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Your Ads, Optimised<br />
          <span className="text-teal">24/7 Without Lifting a Finger</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 max-w-2xl leading-relaxed">
          Our marketing agents monitor your Google and Meta campaigns in real time — adjusting bids, reallocating budget, and improving targeting faster than any human team ever could.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-5 max-w-3xl">
        {MARKETING_METRICS.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
          >
            <MetricCounter {...metric} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
