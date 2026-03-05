'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { CreativeIcon } from '@/components/ui/Icons'
import { CREATIVE_STATS } from '@/content/content'

// Real Sirona client creatives
const LIVE_CREATIVES = [
  {
    id: 'hydrafacial',
    type: 'video',
    src: '/creatives/hydrafacial-glow.mp4',
    treatment: 'Glow Hydrafacial',
    format: 'Video Ad',
    platform: 'Meta',
    generatedIn: '4.2s',
    span: 'row-span-2',
    client: 'Skin Med Spa & Laser',
  },
  {
    id: 'fotona-2d',
    type: 'image',
    src: '/creatives/fotona-2d-story.png',
    treatment: 'Fotona 2D',
    format: 'Story Ad',
    platform: 'Instagram',
    generatedIn: '2.3s',
    span: '',
    client: 'Skin Med Spa & Laser',
  },
  {
    id: 'laser-hair',
    type: 'image',
    src: '/creatives/laser-hair-removal.jpeg',
    treatment: 'Laser Hair Removal',
    format: 'Feed Ad',
    platform: 'Meta',
    generatedIn: '3.1s',
    span: '',
    client: 'Skin Med Spa & Laser',
  },
  {
    id: 'grok-1',
    type: 'video',
    src: '/creatives/grok-ai-1.mp4',
    treatment: 'IV Drip Therapy',
    format: 'Reel',
    platform: 'Instagram',
    generatedIn: '1.2s',
    span: '',
    client: 'Sirona AI',
  },
  {
    id: 'grok-2',
    type: 'video',
    src: '/creatives/grok-ai-2.mp4',
    treatment: 'Skin Rejuvenation',
    format: 'Short Video',
    platform: 'TikTok',
    generatedIn: '2.0s',
    span: '',
    client: 'Sirona AI',
  },
  {
    id: 'fotona-4d',
    type: 'image',
    src: '/creatives/fotona-4d-facelift.jpeg',
    treatment: 'Fotona 4D Facelift',
    format: 'Story Ad',
    platform: 'Instagram',
    generatedIn: '1.8s',
    span: '',
    client: 'Skin Med Spa & Laser',
  },
]

const TICKER_ITEMS = [
  '⚡ Fotona 4D Facelift Story · Generated in 1.8s',
  '⚡ Laser Hair Removal Feed Ad · Live on Meta',
  '⚡ Glow Hydrafacial Video · 3.2× CTR vs manual',
  '⚡ IV Drip Reel · 94k organic reach · 0 production cost',
  '⚡ Skin Rejuvenation TikTok · Generated in 2.0s',
  '⚡ Fotona 2D Story Ad · £28 total cost',
]

const COST_COMPARE = [
  { method: 'AI Generation', cost: '£28', time: 'Under 3s', highlight: true },
  { method: 'Freelancer', cost: '£850', time: '3–5 days', highlight: false },
  { method: 'Agency', cost: '£6,400', time: '2–4 weeks', highlight: false },
]

function LiveTicker() {
  const [offset, setOffset] = useState(0)
  const full = TICKER_ITEMS.join('     ·     ')

  useEffect(() => {
    const id = setInterval(() => setOffset(p => p - 1), 25)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="overflow-hidden whitespace-nowrap border-b border-teal/10 bg-teal/[0.03] py-1.5 flex-shrink-0">
      <div
        className="inline-block font-ui text-[10px] tracking-wider text-teal/60"
        style={{ transform: `translateX(${offset % (full.length * 7)}px)`, willChange: 'transform' }}
      >
        {full}{'     ·     '}{full}
      </div>
    </div>
  )
}

function VideoCard({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.play().catch(() => {})
    }
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    />
  )
}

function CreativeCard({ c, index }: { c: typeof LIVE_CREATIVES[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.05 * index, duration: 0.4 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={() => setHovered(p => !p)}
      className={`relative rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 group ${
        hovered ? 'border-teal/50' : 'border-white/[0.08]'
      } ${c.span}`}
      style={{ boxShadow: hovered ? '0 0 20px rgba(0,180,216,0.12)' : 'none' }}
    >
      {/* Media */}
      <div className="absolute inset-0">
        {c.type === 'video' ? (
          <VideoCard src={c.src} className="w-full h-full object-cover" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={c.src} alt={c.treatment} className="w-full h-full object-cover" />
        )}
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />

      {/* Top badges */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between z-10">
        <span className="font-ui text-[9px] font-semibold tracking-widest uppercase bg-teal text-navy px-2 py-0.5 rounded-full">
          {c.format}
        </span>
        <span className="font-ui text-[9px] text-white/40 bg-navy/60 backdrop-blur-sm px-2 py-0.5 rounded-full">
          {c.platform}
        </span>
      </div>

      {/* Video indicator */}
      {c.type === 'video' && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-8 h-8 rounded-full border border-teal/50 flex items-center justify-center bg-navy/40 backdrop-blur-sm"
          >
            <div className="w-0 h-0 border-t-[5px] border-b-[5px] border-l-[8px] border-transparent border-l-teal/80 ml-0.5" />
          </motion.div>
        </div>
      )}

      {/* Bottom metadata */}
      <div className="absolute bottom-0 left-0 right-0 p-2.5 z-10">
        <p className="font-display text-white font-light leading-tight" style={{ fontSize: 'clamp(10px, 1.2vw, 14px)' }}>
          {c.treatment}
        </p>
        <div className="flex items-center justify-between mt-1">
          <p className="font-ui text-white/30 text-[9px]">{c.client}</p>
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 rounded-full bg-teal animate-pulse" />
            <span className="font-ui text-teal/70 text-[9px]">{c.generatedIn}</span>
          </div>
        </div>
      </div>

      {/* Hover glow */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 pointer-events-none border-2 border-teal/30 rounded-xl"
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function CreativeScreen() {
  const [tab, setTab] = useState<'studio' | 'cost' | 'proof'>('studio')
  const [count, setCount] = useState(47)

  // Simulate live generation counter
  useEffect(() => {
    const id = setInterval(() => {
      setCount(p => p + 1)
    }, 8000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center">

          {/* ─── Left panel ─── */}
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

            <h2 className="font-display font-light text-white leading-[1.0]" style={{ fontSize: 'clamp(30px, 4.5vw, 52px)' }}>
              Real Creatives.<br /><span className="italic text-teal">Zero Shoots.</span>
            </h2>

            <p className="font-ui text-white/40 text-sm mt-4 leading-relaxed">
              These are live examples produced by Sirona's Creative AI for real UK aesthetics clinics. No photographers. No agencies. No delays.
            </p>

            {/* Live counter */}
            <div className="mt-5 flex items-center gap-3 p-4 border border-teal/20 rounded-2xl bg-teal/[0.04]">
              <div className="w-2 h-2 rounded-full bg-teal animate-pulse flex-shrink-0" />
              <div>
                <div className="flex items-baseline gap-1.5">
                  <motion.span
                    key={count}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="font-display text-teal font-light"
                    style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}
                  >
                    {count}
                  </motion.span>
                  <span className="font-ui text-white/30 text-xs">creatives generated today</span>
                </div>
                <p className="font-ui text-white/20 text-[10px] mt-0.5">from £28 per campaign · avg. 2.4s per asset</p>
              </div>
            </div>

            {/* Cost pill */}
            <div className="mt-4 flex items-center gap-2 flex-wrap">
              {[
                { label: 'AI', val: '£28', color: 'text-teal border-teal/30 bg-teal/5' },
                { label: 'Freelancer', val: '£850', color: 'text-white/30 border-white/10' },
                { label: 'Agency', val: '£6,400', color: 'text-white/20 border-white/[0.06]' },
              ].map(item => (
                <div key={item.label} className={`flex items-center gap-1.5 border rounded-full px-3 py-1 ${item.color}`}>
                  <span className="font-ui text-[9px] tracking-widest uppercase">{item.label}</span>
                  <span className="font-display text-sm">{item.val}</span>
                </div>
              ))}
            </div>

            {/* Tab switcher */}
            <div className="flex gap-1 p-1 bg-white/[0.03] rounded-xl border border-white/[0.06] w-fit mt-5">
              {(['studio', 'cost', 'proof'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`font-ui text-[10px] px-3 py-1.5 rounded-lg tracking-wider uppercase transition-all ${
                    tab === t ? 'bg-teal text-navy font-semibold' : 'text-white/30 hover:text-white/50'
                  }`}>
                  {t === 'studio' ? '⚡ Studio' : t}
                </button>
              ))}
            </div>
          </motion.div>

          {/* ─── Right panel ─── */}
          <div className="relative z-10 flex-1 w-full flex flex-col overflow-hidden">

            <AnimatePresence mode="wait">
              {tab === 'studio' && (
                <motion.div key="studio"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex flex-col h-full"
                >
                  {/* Live ticker */}
                  <LiveTicker />

                  {/* Creative grid */}
                  <div className="p-4 md:pr-12 md:pl-4 md:py-6">
                    {/* Desktop: asymmetric masonry grid */}
                    <div className="hidden md:grid md:grid-cols-3 md:grid-rows-2 gap-2.5" style={{ height: 'calc(100vh - 280px)', maxHeight: '480px' }}>
                      {/* Featured video — spans 2 rows */}
                      <div className="row-span-2 relative rounded-xl overflow-hidden border border-white/[0.08] group cursor-pointer"
                        style={{ boxShadow: '0 0 40px rgba(0,180,216,0.06)' }}>
                        <VideoCard src="/creatives/hydrafacial-glow.mp4" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/10 to-transparent" />
                        {/* Top badge */}
                        <div className="absolute top-3 left-3 right-3 flex justify-between z-10">
                          <span className="font-ui text-[9px] font-bold tracking-widest uppercase bg-teal text-navy px-2 py-0.5 rounded-full">Video Ad</span>
                          <span className="font-ui text-[9px] text-white/40 bg-navy/70 backdrop-blur-sm px-2 py-0.5 rounded-full">Meta</span>
                        </div>
                        {/* Play indicator */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
                            transition={{ duration: 2.5, repeat: Infinity }}
                            className="w-12 h-12 rounded-full border-2 border-teal/60 flex items-center justify-center bg-navy/50 backdrop-blur-sm"
                          >
                            <div className="w-0 h-0 border-t-[7px] border-b-[7px] border-l-[12px] border-transparent border-l-teal ml-1" />
                          </motion.div>
                        </div>
                        {/* Bottom */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                          <div className="flex items-center gap-2 mb-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                            <span className="font-ui text-teal text-[10px] tracking-widest uppercase">Live · Playing Now</span>
                          </div>
                          <p className="font-display text-white text-xl font-light">Glow Hydrafacial</p>
                          <p className="font-ui text-white/30 text-xs mt-0.5">Skin Med Spa & Laser · Generated in 4.2s</p>
                        </div>
                      </div>

                      {/* Other 5 cards */}
                      {LIVE_CREATIVES.slice(1).map((c, i) => (
                        <CreativeCard key={c.id} c={c} index={i + 1} />
                      ))}
                    </div>

                    {/* Mobile: simpler 2-column grid */}
                    <div className="md:hidden grid grid-cols-2 gap-2.5">
                      {LIVE_CREATIVES.map((c, i) => (
                        <div key={c.id}
                          className={`relative rounded-xl overflow-hidden border border-white/[0.08] ${i === 0 ? 'col-span-2' : ''}`}
                          style={{ height: i === 0 ? '200px' : '140px' }}
                        >
                          {c.type === 'video' ? (
                            <VideoCard src={c.src} className="w-full h-full object-cover" />
                          ) : (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={c.src} alt={c.treatment} className="w-full h-full object-cover" />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent" />
                          <div className="absolute top-2 left-2">
                            <span className="font-ui text-[8px] font-bold uppercase bg-teal text-navy px-1.5 py-0.5 rounded-full">{c.format}</span>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 p-2">
                            <p className="font-display text-white text-sm font-light">{c.treatment}</p>
                            <div className="flex items-center gap-1 mt-0.5">
                              <div className="w-1 h-1 rounded-full bg-teal animate-pulse" />
                              <span className="font-ui text-teal/60 text-[9px]">{c.generatedIn}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {tab === 'cost' && (
                <motion.div key="cost"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 px-5 py-6 md:pr-12 justify-center"
                >
                  <p className="font-ui text-white/25 text-xs tracking-widest uppercase mb-2">Cost Per Video Ad — Real Comparison</p>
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
                </motion.div>
              )}

              {tab === 'proof' && (
                <motion.div key="proof"
                  initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  className="flex flex-col gap-3 px-5 py-6 md:pr-12 justify-center"
                >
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  )
}
