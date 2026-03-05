'use client'

import { useEffect, useRef } from 'react'

interface Options {
  timeoutMs: number
  onReset: () => void
}

export function useIdleReset({ timeoutMs, onReset }: Options) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onResetRef = useRef(onReset)
  const timeoutRef = useRef(timeoutMs)

  useEffect(() => {
    onResetRef.current = onReset
  }, [onReset])

  useEffect(() => {
    timeoutRef.current = timeoutMs
  }, [timeoutMs])

  useEffect(() => {
    const resetTimer = () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => onResetRef.current(), timeoutRef.current)
    }

    resetTimer()
    const events = ['touchstart', 'mousedown', 'keydown']
    events.forEach((e) => document.addEventListener(e, resetTimer))

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      events.forEach((e) => document.removeEventListener(e, resetTimer))
    }
  }, [])
}
