'use client'

import { useState } from 'react'
import { useNarration } from '@/hooks/useNarration'

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function AskMeModal({ isOpen, onClose }: Props) {
  const [question, setQuestion] = useState('')
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(false)
  const { speak } = useNarration()

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setReply('')
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      })
      const data = await res.json()
      if (res.ok && data.reply) {
        setReply(data.reply)
        speak(data.reply)
      } else {
        setReply(data.error ?? 'Something went wrong. Please speak to our team.')
      }
    } catch {
      setReply('Unable to connect. Please speak to our team at the booth.')
    } finally {
      setLoading(false)
      setQuestion('')
    }
  }

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-12"
      style={{ background: 'rgba(26,31,60,0.92)', backdropFilter: 'blur(16px)' }}>
      <div className="w-full max-w-2xl border border-white/[0.08] rounded-2xl p-10"
        style={{ background: 'rgba(255,255,255,0.02)' }}>

        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="font-ui text-teal text-xs tracking-[0.4em] uppercase mb-2">Sirona AI</p>
            <h2 className="font-display text-3xl font-light text-white">Ask me anything</h2>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="font-ui text-white/20 hover:text-white text-2xl transition-colors"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask me anything about Sirona's AI agents..."
            className="flex-1 bg-white/[0.04] border border-white/10 rounded-xl px-5 py-3.5 text-white font-ui text-sm placeholder:text-white/20 outline-none focus:border-teal/40 transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="font-ui text-xs tracking-widest uppercase border border-teal/40 text-teal px-6 py-3 rounded-xl hover:bg-teal hover:text-navy disabled:opacity-40 transition-all"
          >
            {loading ? '···' : 'Ask'}
          </button>
        </form>

        {reply && (
          <div className="border border-white/[0.06] rounded-xl p-5"
            style={{ background: 'rgba(255,255,255,0.02)' }}>
            <p className="font-display text-white/80 text-lg font-light leading-relaxed">{reply}</p>
          </div>
        )}
      </div>
    </div>
  )
}
