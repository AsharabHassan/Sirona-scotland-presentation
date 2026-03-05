'use client'

import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { CTA_QR_CODE_URL } from '@/content/content'

export default function CTAScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center pb-20 px-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-4 uppercase">
          Ready to grow?
        </p>
        <h2 className="text-6xl font-black text-white leading-tight">
          Put Your Clinic<br />
          <span className="text-teal">on Autopilot.</span>
        </h2>
        <p className="text-white/50 text-xl mt-6 max-w-xl mx-auto leading-relaxed">
          Scan the code below to learn more, or speak to our team right here at the booth today.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative"
      >
        <motion.div
          className="absolute -inset-3 rounded-3xl"
          animate={{
            boxShadow: [
              '0 0 30px #00B4D840',
              '0 0 80px #00B4D870',
              '0 0 30px #00B4D840',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <div className="bg-white p-6 rounded-3xl relative">
          <QRCodeSVG value={CTA_QR_CODE_URL} size={180} />
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-white/30 text-sm mt-6 tracking-wider"
      >
        sironaaesthetics.co.uk
      </motion.p>
    </div>
  )
}
