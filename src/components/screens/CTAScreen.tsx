'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { CTA_QR_CODE_URL, ROI_STATS } from '@/content/content'

export default function CTAScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="absolute inset-0 overflow-y-auto overscroll-none pb-24 md:pb-20">
        <div className="flex flex-col md:flex-row min-h-full items-start md:items-center px-5 pt-8 pb-4 md:px-16 gap-8 md:gap-16">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full"
          >
            <p className="font-ui text-teal text-xs tracking-[0.5em] uppercase mb-4">Begin Your Transformation</p>
            <h2 className="font-display font-light text-white leading-[0.9] tracking-tight mb-6"
              style={{ fontSize: 'clamp(36px, 7vw, 80px)' }}>
              Put Your Clinic<br /><span className="italic text-teal">on Autopilot.</span>
            </h2>

            {/* ROI stat grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {ROI_STATS.map((s, i) => (
                <motion.div key={s.value}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3">
                  <p className="font-display text-teal font-light" style={{ fontSize: 'clamp(18px, 2.5vw, 24px)' }}>{s.value}</p>
                  <p className="font-ui text-white/40 text-xs mt-0.5 leading-relaxed">{s.label}</p>
                  <p className="font-ui text-white/15 text-[9px] mt-1">{s.source}</p>
                </motion.div>
              ))}
            </div>

            <p className="font-ui text-white/30 text-sm leading-relaxed">
              Scan the code, or speak to our team at the booth today.
            </p>
          </motion.div>

          {/* Right — QR + summary */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col items-center gap-5 md:flex-shrink-0 w-full md:w-auto"
          >
            <motion.div
              className="relative p-4 bg-white rounded-2xl"
              animate={{ boxShadow: ['0 0 30px rgba(0,180,216,0.15)', '0 0 80px rgba(0,180,216,0.35)', '0 0 30px rgba(0,180,216,0.15)'] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <QRCodeSVG value={CTA_QR_CODE_URL} size={140} />
            </motion.div>

            <div className="text-center w-full">
              <p className="font-display text-white/60 text-lg">sironaaesthetics.co.uk</p>
              <p className="font-ui text-white/20 text-xs mt-1 tracking-widest mb-4">Scan or tap to book a free demo</p>
              <a
                href={CTA_QR_CODE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-ui text-xs tracking-widest uppercase bg-teal text-navy px-6 py-3 rounded-full hover:brightness-110 active:scale-95 transition-all duration-200 font-semibold shadow-[0_0_15px_rgba(0,180,216,0.3)] hover:shadow-[0_0_25px_rgba(0,180,216,0.5)]"
              >
                Book Demo Now →
              </a>
            </div>

            {/* Three pillars summary */}
            <div className="flex flex-col gap-2 w-full min-w-[240px]">
              {[
                { n: '01', t: 'Marketing AI', d: '24/7 campaign optimisation' },
                { n: '02', t: 'Creative AI', d: 'Content at machine speed' },
                { n: '03', t: 'Sales AI', d: '<10s lead response' },
              ].map((item) => (
                <div key={item.n} className="flex items-center gap-3 border border-white/[0.05] rounded-xl px-4 py-2.5 bg-white/[0.02]">
                  <span className="font-ui text-teal/40 text-xs">{item.n}</span>
                  <span className="font-display text-white/70 text-sm">{item.t}</span>
                  <span className="font-ui text-white/25 text-xs ml-auto">{item.d}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
