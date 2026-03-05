'use client'

import { motion } from 'framer-motion'
import { SALES_CHAT_MESSAGES } from '@/content/content'
import { useEffect, useState } from 'react'

const FEATURES = [
  { icon: '⚡', label: 'Answers in <10 seconds' },
  { icon: '📅', label: 'Books consultations' },
  { icon: '💷', label: 'Collects deposits' },
  { icon: '🔄', label: 'Re-engages clients' },
]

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
    <div className="w-full h-full flex items-center justify-center px-12 pb-20 gap-16">
      {/* Left: copy */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 max-w-lg"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3 uppercase">
          AI Agent 03
        </p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Every Lead Answered<br />
          <span className="text-teal">in Under 10 Seconds.</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 leading-relaxed">
          Day or night. Text, calls, and email. Our sales agents book consultations, collect deposits, re-engage dormant clients, and follow up post-treatment — automatically.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-3">
          {FEATURES.map((feat, i) => (
            <motion.div
              key={feat.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-3 bg-teal/5 border border-teal/20 rounded-xl p-3"
            >
              <span className="text-xl">{feat.icon}</span>
              <span className="text-white/70 text-sm font-semibold">{feat.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Right: chat simulation */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-80 bg-navy-light border border-teal/20 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0"
      >
        <div className="bg-teal/10 px-4 py-3 flex items-center gap-3 border-b border-teal/20">
          <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <p className="text-teal text-sm font-bold">Sirona AI Agent · Online</p>
        </div>
        <div className="p-4 flex flex-col gap-3 min-h-[280px]">
          {SALES_CHAT_MESSAGES.slice(0, visibleCount).map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.from === 'lead' ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                  msg.from === 'lead'
                    ? 'bg-white/10 text-white/80'
                    : 'bg-teal text-navy font-medium'
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>
        {visibleCount >= 2 && (
          <div className="px-4 pb-3 border-t border-teal/10 pt-2">
            <p className="text-white/20 text-xs text-right">
              ⚡ Response time: 8 seconds
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
