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
    <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm flex items-center justify-center z-50 p-8">
      <div className="bg-navy-light border border-teal/30 rounded-2xl p-8 w-full max-w-2xl shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-teal">Ask me anything</h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-white/50 hover:text-white text-3xl leading-none"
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
            className="flex-1 bg-navy border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-teal transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-teal text-navy font-bold px-6 py-3 rounded-xl disabled:opacity-50 transition-opacity"
          >
            {loading ? '...' : 'Ask'}
          </button>
        </form>

        {reply && (
          <div className="bg-navy rounded-xl p-4 border border-teal/20">
            <p className="text-white leading-relaxed">{reply}</p>
          </div>
        )}
      </div>
    </div>
  )
}
