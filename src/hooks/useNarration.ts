'use client'

import { useCallback, useRef } from 'react'

export function useNarration() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const urlRef = useRef<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const stopAll = useCallback(() => {
    // Abort any in-flight fetch
    if (abortRef.current) {
      abortRef.current.abort()
      abortRef.current = null
    }
    // Stop current audio playback
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    // Stop browser TTS
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
  }, [])

  const speak = useCallback(async (text: string) => {
    if (!text) return

    // Always stop everything first to prevent double playback
    stopAll()

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const res = await fetch('/api/elevenlabs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      })

      // If aborted between fetch start and response, bail
      if (controller.signal.aborted) return

      if (res.status === 503) {
        // ElevenLabs not configured — fall back to browser TTS
        if (typeof window !== 'undefined' && window.speechSynthesis) {
          const utterance = new SpeechSynthesisUtterance(text)
          utterance.rate = 0.95
          window.speechSynthesis.speak(utterance)
        }
        return
      }

      if (!res.ok) throw new Error('Voice API failed')

      const blob = await res.blob()

      // Check again — user may have navigated while blob was being read
      if (controller.signal.aborted) return

      const url = URL.createObjectURL(blob)
      urlRef.current = url

      const audio = new Audio(url)
      audioRef.current = audio
      audio.onended = () => {
        URL.revokeObjectURL(url)
        urlRef.current = null
        audioRef.current = null
      }
      await audio.play()
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return // intentional cancel
      console.warn('Narration failed, falling back to browser TTS:', err)
      // stopAll() already cancelled any existing speech at entry — just start fresh TTS
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.rate = 0.95
        window.speechSynthesis.speak(utterance)
      }
    }
  }, [stopAll])

  return { speak, cancel: stopAll }
}
