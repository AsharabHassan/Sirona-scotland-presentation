'use client'

import { useState, useCallback, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SCREENS, ScreenId, NARRATION_SCRIPTS, IDLE_TIMEOUT_MS } from '@/content/content'
import { useNarration } from '@/hooks/useNarration'
import { useIdleReset } from '@/hooks/useIdleReset'
import IdleScreen from '@/components/screens/IdleScreen'
import IntroScreen from '@/components/screens/IntroScreen'
import MarketingScreen from '@/components/screens/MarketingScreen'
import CreativeScreen from '@/components/screens/CreativeScreen'
import SalesScreen from '@/components/screens/SalesScreen'
import CTAScreen from '@/components/screens/CTAScreen'
import BottomNav from '@/components/ui/BottomNav'
import AskMeButton from '@/components/ui/AskMeButton'
import AskMeModal from '@/components/ui/AskMeModal'

const SCREEN_COMPONENTS: Record<ScreenId, React.ComponentType> = {
  idle: IdleScreen,
  intro: IntroScreen,
  marketing: MarketingScreen,
  creative: CreativeScreen,
  sales: SalesScreen,
  cta: CTAScreen,
}

export default function KioskPage() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('idle')
  const [isAskOpen, setIsAskOpen] = useState(false)
  const { speak, cancel } = useNarration()
  const narrationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goToScreen = useCallback((screen: ScreenId) => {
    cancel()
    if (narrationTimerRef.current) clearTimeout(narrationTimerRef.current)
    setCurrentScreen(screen)
    if (NARRATION_SCRIPTS[screen]) {
      narrationTimerRef.current = setTimeout(() => speak(NARRATION_SCRIPTS[screen]), 500)
    }
  }, [speak, cancel])

  const goNext = useCallback(() => {
    const idx = SCREENS.indexOf(currentScreen)
    if (idx < SCREENS.length - 1) goToScreen(SCREENS[idx + 1])
  }, [currentScreen, goToScreen])

  const goBack = useCallback(() => {
    const idx = SCREENS.indexOf(currentScreen)
    if (idx > 1) goToScreen(SCREENS[idx - 1])
  }, [currentScreen, goToScreen])

  const handleTapIdle = useCallback(() => {
    if (currentScreen === 'idle') goToScreen('intro')
  }, [currentScreen, goToScreen])

  const resetToIdle = useCallback(() => {
    cancel()
    if (narrationTimerRef.current) clearTimeout(narrationTimerRef.current)
    setCurrentScreen('idle')
    setIsAskOpen(false)
  }, [cancel])

  useIdleReset({ timeoutMs: IDLE_TIMEOUT_MS, onReset: resetToIdle })

  const ScreenComponent = SCREEN_COMPONENTS[currentScreen]
  const showNav = currentScreen !== 'idle'

  return (
    <main
      className="relative w-screen h-screen bg-navy overflow-hidden"
      onClick={currentScreen === 'idle' ? handleTapIdle : undefined}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <ScreenComponent />
        </motion.div>
      </AnimatePresence>

      {showNav && (
        <>
          <BottomNav
            current={currentScreen}
            onNavigate={goToScreen}
            onNext={goNext}
            onBack={goBack}
          />
          <AskMeButton onClick={() => setIsAskOpen(true)} />
        </>
      )}

      <AskMeModal
        isOpen={isAskOpen}
        onClose={() => setIsAskOpen(false)}
      />
    </main>
  )
}
