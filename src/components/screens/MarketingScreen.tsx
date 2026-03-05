'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useState } from 'react'
import { MARKETING_METRICS, MARKETING_STATS } from '@/content/content'
import { MarketingIcon } from '@/components/ui/Icons'

function Counter({ value, prefix = '', suffix = '', direction = 'up', className = '' }: {
  value: number; prefix?: string; suffix?: string; direction?: 'up' | 'down'; className?: string
}) {
  const count = useMotionValue(direction === 'down' ? value * 3 : 0)
  const display = useTransform(count, (v) => `${prefix}${Number.isInteger(value) ? Math.round(v) : v.toFixed(2)}${suffix}`)
  useEffect(() => { const c = animate(count, value, { duration: 2.5, ease: 'easeOut' }); return c.stop }, [count, value])
  return <motion.span className={className}>{display}</motion.span>
}

const PLATFORMS = [
  { name: 'Google Ads', icon: 'G', spend: '£24,200', roas: '9.1×', leads: '247', cpl: '£98', trend: '+18%', width: 72 },
  { name: 'Meta Ads', icon: 'f', spend: '£23,120', roas: '7.8×', leads: '193', cpl: '£120', trend: '+22%', width: 58 },
]

export default function MarketingScreen() {
  const [tab, setTab] = useState<'metrics' | 'platforms' | 'proof'>('metrics')
  const [hero] = MARKETING_METRICS

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center">

          {/* Left */}
          <motion.div
            className="relative z-10 px-5 pt-8 md:pl-16 md:pr-10 flex flex-col justify-center w-full md:w-[46%] md:flex-shrink-0"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
                <MarketingIcon className="w-4 h-4 text-teal" />
              </div>
              <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase">AI Agent 01 — Marketing</p>
            </div>

            <div className="relative mb-1">
              <p className="font-display font-light leading-none text-teal" style={{ fontSize: 'clamp(60px, 13vw, 130px)' }}>
                <Counter value={hero.value} suffix={hero.suffix} prefix={hero.prefix} />
              </p>
              <div className="absolute inset-0 blur-[80px] opacity-15 bg-teal pointer-events-none" />
            </div>
            <p className="font-ui text-white/35 text-xs tracking-[0.3em] uppercase mb-1">{hero.label}</p>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
              <p className="font-ui text-white/25 text-xs">Live optimising · Updated every 60 seconds</p>
            </div>

            <h2 className="font-display font-light text-white italic leading-tight mb-5 max-w-sm" style={{ fontSize: 'clamp(18px, 2.5vw, 28px)' }}>
              &ldquo;Campaigns that optimise themselves while you sleep.&rdquo;
            </h2>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-white/[0.03] rounded-xl border border-white/[0.06] w-fit">
              {(['metrics', 'platforms', 'proof'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`font-ui text-[10px] px-3 py-1.5 rounded-lg tracking-wider uppercase transition-all ${
                    tab === t ? 'bg-teal text-navy font-semibold' : 'text-white/30 hover:text-white/60'
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — dynamic panel */}
          <div className="relative z-10 flex-1 flex flex-col gap-3 px-5 pt-4 pb-4 md:pr-16 md:pl-0 w-full">
            {tab === 'metrics' && (
              <>
                {MARKETING_METRICS.slice(1).map((m, i) => (
                  <motion.div key={m.label}
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 hover:border-teal/20 transition-colors"
                  >
                    <p className="font-ui text-white/25 text-[10px] tracking-widest uppercase mb-1">{m.label}</p>
                    <p className="font-display text-white/90 font-light" style={{ fontSize: 'clamp(26px, 4vw, 44px)' }}>
                      <Counter {...m} />
                    </p>
                  </motion.div>
                ))}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                  className="bg-teal/[0.04] border border-teal/15 rounded-2xl px-5 py-4">
                  <p className="font-ui text-white/25 text-[10px] tracking-widest uppercase mb-2">Industry Benchmark</p>
                  <p className="font-display text-teal text-2xl">+22%</p>
                  <p className="font-ui text-white/35 text-xs mt-1">average ROAS improvement with Meta AI campaigns vs manual</p>
                  <p className="font-ui text-white/15 text-[10px] mt-1">Source: Meta Internal Data</p>
                </motion.div>
              </>
            )}
            {tab === 'platforms' && PLATFORMS.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center font-ui text-teal text-sm font-bold">{p.icon}</div>
                    <div>
                      <p className="font-ui text-white/80 text-sm font-medium">{p.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="w-1 h-1 rounded-full bg-teal animate-pulse" />
                        <p className="font-ui text-teal text-[10px]">AI optimising</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-teal text-2xl">{p.roas}</p>
                    <p className="font-ui text-white/25 text-[10px]">ROAS</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[['Spend', p.spend], ['Leads', p.leads], ['CPL', p.cpl]].map(([l, v]) => (
                    <div key={l}>
                      <p className="font-ui text-white/25 text-[10px] uppercase tracking-wider">{l}</p>
                      <p className="font-ui text-white/70 text-sm font-medium">{v}</p>
                    </div>
                  ))}
                </div>
                <div className="h-px bg-white/[0.05] rounded-full overflow-hidden">
                  <motion.div className="h-full bg-teal/50 rounded-full"
                    initial={{ width: '0%' }} animate={{ width: `${p.width}%` }}
                    transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: 'easeOut' }} />
                </div>
                <p className="font-ui text-teal/50 text-[10px] mt-1 text-right">{p.trend} this month</p>
              </motion.div>
            ))}
            {tab === 'proof' && (
              <div className="flex flex-col gap-3">
                {MARKETING_STATS.map((s, i) => (
                  <motion.div key={s.value}
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white/[0.03] border border-white/[0.07] rounded-2xl px-5 py-4 flex items-start gap-4">
                    <p className="font-display text-teal font-light flex-shrink-0" style={{ fontSize: 'clamp(24px, 3.5vw, 40px)' }}>{s.value}</p>
                    <div>
                      <p className="font-ui text-white/60 text-sm leading-relaxed">{s.label}</p>
                      <p className="font-ui text-white/20 text-[10px] mt-1">Source: {s.source}</p>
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
