'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { CTA_QR_CODE_URL } from '@/content/content'

export default function CTAScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden bg-navy flex items-center justify-center pb-20">
      <div className="mesh-bg" />
      <div className="corner-tl" /><div className="corner-tr" /><div className="corner-bl" /><div className="corner-br" />

      <div className="relative z-10 flex items-center gap-24">
        {/* Left — headline */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg"
        >
          <p className="font-ui text-teal text-xs tracking-[0.5em] uppercase mb-6">
            Begin Your Transformation
          </p>
          <h2 className="font-display font-light text-white leading-[0.9] tracking-tight"
            style={{ fontSize: 'clamp(56px, 8vw, 88px)' }}>
            Put Your Clinic<br />
            <span className="italic text-teal">on Autopilot.</span>
          </h2>
          <p className="font-ui text-white/40 text-lg mt-6 leading-relaxed">
            Scan to learn more, or speak to our team at the booth today.
          </p>

          <div className="mt-10 space-y-3">
            {[
              '24/7 Marketing AI agents',
              'AI-powered content creation',
              'Instant lead response',
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-px h-4 bg-teal/50" />
                <span className="font-ui text-white/40 text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right — QR code */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-5 flex-shrink-0"
        >
          <motion.div
            className="relative p-5 bg-white rounded-2xl"
            animate={{
              boxShadow: [
                '0 0 30px rgba(0,180,216,0.2)',
                '0 0 80px rgba(0,180,216,0.4)',
                '0 0 30px rgba(0,180,216,0.2)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <QRCodeSVG value={CTA_QR_CODE_URL} size={160} />
          </motion.div>
          <p className="font-ui text-white/20 text-xs tracking-[0.3em] uppercase">
            sironaaesthetics.co.uk
          </p>
        </motion.div>
      </div>
    </div>
  )
}
