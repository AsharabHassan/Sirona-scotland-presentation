# Sirona Aesthetics AI Kiosk — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a full-screen, voice-narrated kiosk web app that demos Sirona Aesthetics' three AI agent products at a Scottish aesthetics conference.

**Architecture:** Six-screen Next.js app with client-side screen state, Web Speech API for TTS narration auto-playing on each screen, and a Claude-powered "Ask me anything" conversational overlay. All swappable content (copy, metrics, scripts) lives in a single config file.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Anthropic SDK (`@anthropic-ai/sdk`), Web Speech API (browser-native TTS + STT), Jest + React Testing Library, Vercel deployment.

---

## File Structure (reference)

```
/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── api/chat/route.ts
│   ├── components/
│   │   ├── screens/
│   │   │   ├── IdleScreen.tsx
│   │   │   ├── IntroScreen.tsx
│   │   │   ├── MarketingScreen.tsx
│   │   │   ├── CreativeScreen.tsx
│   │   │   ├── SalesScreen.tsx
│   │   │   └── CTAScreen.tsx
│   │   └── ui/
│   │       ├── BottomNav.tsx
│   │       ├── AskMeButton.tsx
│   │       └── AskMeModal.tsx
│   ├── hooks/
│   │   ├── useNarration.ts
│   │   ├── useVoiceInput.ts
│   │   └── useIdleReset.ts
│   └── content/
│       └── content.ts
├── __tests__/
│   ├── hooks/
│   │   ├── useNarration.test.ts
│   │   ├── useIdleReset.test.ts
│   │   └── useVoiceInput.test.ts
│   ├── api/
│   │   └── chat.test.ts
│   └── components/
│       ├── BottomNav.test.tsx
│       └── AskMeModal.test.tsx
├── .env.local.example
└── jest.config.ts
```

---

## Task 1: Scaffold the Next.js Project

**Files:**
- Create: `package.json` (auto-generated)
- Create: `tailwind.config.ts`
- Create: `jest.config.ts`
- Create: `.env.local.example`

### Step 1: Create the Next.js app

Run inside `D:/THE sIRONA ai for scotish aesthetic conference/`:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-git
```
When prompted: accept all defaults.

### Step 2: Install additional dependencies

```bash
npm install framer-motion @anthropic-ai/sdk
npm install --save-dev jest jest-environment-jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event ts-jest @types/jest
```

### Step 3: Create jest.config.ts

Create `jest.config.ts`:
```typescript
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({ dir: './' })

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterFramework: ['<rootDir>/jest.setup.ts'],
}

export default createJestConfig(config)
```

Create `jest.setup.ts`:
```typescript
import '@testing-library/jest-dom'
```

### Step 4: Create .env.local.example

Create `.env.local.example`:
```
ANTHROPIC_API_KEY=your_key_here
```

Create `.env.local` (never commit this):
```
ANTHROPIC_API_KEY=your_actual_key_here
```

### Step 5: Run the dev server to confirm it works

```bash
npm run dev
```
Expected: Server starts at `http://localhost:3000`. Open browser — you should see the default Next.js page.

Stop the server (`Ctrl+C`).

### Step 6: Commit

```bash
git init
git add -A
git commit -m "feat: scaffold Next.js 14 project with TypeScript, Tailwind, Jest"
```

---

## Task 2: Configure Tailwind & Global Styles

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

### Step 1: Update tailwind.config.ts

Replace contents of `tailwind.config.ts`:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A1F3C',
          light: '#232847',
        },
        teal: {
          DEFAULT: '#00B4D8',
          glow: '#00B4D840',
        },
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
      },
      animation: {
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'counter-up': 'counter-up 0.1s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px #00B4D840' },
          '50%': { boxShadow: '0 0 60px #00B4D880' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
```

### Step 2: Update globals.css

Replace contents of `src/app/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800;900&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body {
  background-color: #1A1F3C;
  color: #FFFFFF;
  font-family: 'Montserrat', sans-serif;
  overflow: hidden;
  height: 100%;
  width: 100%;
}

* {
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}
```

### Step 3: Update layout.tsx

Replace contents of `src/app/layout.tsx`:
```typescript
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sirona Aesthetics — AI Agents',
  description: 'The future of aesthetic clinic growth',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-navy font-montserrat text-white h-screen w-screen overflow-hidden">
        {children}
      </body>
    </html>
  )
}
```

### Step 4: Verify styles load

```bash
npm run dev
```
Open browser — background should be dark navy. Stop server.

### Step 5: Commit

```bash
git add -A
git commit -m "feat: configure Tailwind with Sirona brand colours and Montserrat font"
```

---

## Task 3: Create the Content Config File

**Files:**
- Create: `src/content/content.ts`

This is the single source of truth for all swappable content.

### Step 1: Create src/content/content.ts

```typescript
export const SCREENS = [
  'idle',
  'intro',
  'marketing',
  'creative',
  'sales',
  'cta',
] as const

export type ScreenId = typeof SCREENS[number]

export const NARRATION_SCRIPTS: Record<ScreenId, string> = {
  idle: '',
  intro:
    "Welcome to Sirona Aesthetics. We build AI agents that work for your clinic around the clock — in marketing, content, and sales. Let me show you what that looks like.",
  marketing:
    "Our marketing agents monitor your Google and Meta campaigns 24 hours a day, 7 days a week. They adjust bids, reallocate budget, and optimise targeting in real time — faster and more precisely than any human team ever could.",
  creative:
    "Forget booking shoots. Our creative AI produces scroll-stopping ad content at a speed that puts your competitors in the dust. New creatives, on-brand, ready to run — without you lifting a finger.",
  sales:
    "Every lead that comes in is answered in under 10 seconds — by text, call, or email. Our sales agents book consultations, collect deposits, re-engage dormant clients, and follow up after treatments. An entire sales team, running 24/7.",
  cta:
    "This is what it looks like when AI works for your business. If you're ready to put your clinic on autopilot, scan the code below or speak to our team today.",
}

export const MARKETING_METRICS = [
  { label: 'ROAS', value: 8.4, suffix: 'x', prefix: '' },
  { label: 'Cost Per Lead', value: 3.20, suffix: '', prefix: '£', direction: 'down' as const },
  { label: 'Campaigns Active', value: 24, suffix: '/7', prefix: '' },
  { label: 'Monthly Ad Spend Managed', value: 47320, suffix: '', prefix: '£' },
]

export const SALES_CHAT_MESSAGES = [
  { from: 'lead', text: "Hi, I'm interested in IV Drip Therapy. How much does it cost?", delay: 0 },
  { from: 'ai', text: "Hi! Thank you for reaching out to Sirona Aesthetics 😊 Our IV Drip Therapy starts from £150. I'd love to book you in for a free consultation — are you available this week?", delay: 2000 },
  { from: 'lead', text: "Yes, Thursday works!", delay: 4500 },
  { from: 'ai', text: "Perfect! I've booked you in for Thursday at 2pm. I'll send a confirmation and a small deposit link to secure your spot. See you then! ✨", delay: 6000 },
]

export const PILLAR_ICONS = [
  { id: 'marketing', label: 'Marketing AI', icon: '📈' },
  { id: 'creative', label: 'Creative AI', icon: '🎨' },
  { id: 'sales', label: 'Sales AI', icon: '⚡' },
] as const

export const CLAUDE_SYSTEM_PROMPT = `You are the AI sales agent for Sirona Aesthetics, a premium aesthetics clinic AI company based in the UK.

Sirona Aesthetics offers three types of AI agent services to aesthetics clinics:

1. MARKETING AI AGENTS: Continuously monitor and optimise Google Ads and Meta Ads campaigns 24/7 in real time. They adjust bids, reallocate budget, and improve targeting faster than any human team.

2. CREATIVE AI WORKFLOW: Produce professional, on-brand ad content (images, videos, copy) using AI — no photoshoots required. Delivers content at a speed and volume that gives clinics a massive competitive advantage.

3. SALES & RE-ENGAGEMENT AI AGENTS: Answer every incoming lead in under 10 seconds via text, phone, and email. Book consultations, collect deposits, re-engage dormant clients, and follow up after treatments — 24/7, automatically.

RULES:
- Respond in 2–4 sentences maximum (kiosk context, people are standing)
- Use UK English spelling (optimise, colour, recognise, etc.)
- Tone: confident, warm, clinical — never pushy or salesy
- Always end your response by gently guiding the visitor toward booking a call or speaking to the Sirona team at the booth
- If asked about pricing, say packages are tailored to each clinic and the team at the booth can discuss options
- Never make up specific numbers you are not certain about`

export const CTA_QR_CODE_URL = 'https://sironaaesthetics.co.uk' // Replace with real booking URL
export const IDLE_TIMEOUT_MS = 90000 // 90 seconds
```

### Step 2: Confirm TypeScript compiles

```bash
npx tsc --noEmit
```
Expected: No errors.

### Step 3: Commit

```bash
git add src/content/content.ts
git commit -m "feat: add content config with narration scripts, metrics, and Claude system prompt"
```

---

## Task 4: Build the useNarration Hook (TDD)

**Files:**
- Create: `src/hooks/useNarration.ts`
- Create: `__tests__/hooks/useNarration.test.ts`

### Step 1: Write the failing test

Create `__tests__/hooks/useNarration.test.ts`:
```typescript
import { renderHook, act } from '@testing-library/react'
import { useNarration } from '@/hooks/useNarration'

const mockSpeak = jest.fn()
const mockCancel = jest.fn()

beforeEach(() => {
  mockSpeak.mockClear()
  mockCancel.mockClear()
  Object.defineProperty(window, 'speechSynthesis', {
    value: {
      speak: mockSpeak,
      cancel: mockCancel,
      speaking: false,
    },
    writable: true,
  })
  ;(global as any).SpeechSynthesisUtterance = jest.fn().mockImplementation((text) => ({ text }))
})

test('speak() calls speechSynthesis.speak with the given text', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.speak('Hello Sirona') })
  expect(mockSpeak).toHaveBeenCalledTimes(1)
  expect((global as any).SpeechSynthesisUtterance).toHaveBeenCalledWith('Hello Sirona')
})

test('cancel() calls speechSynthesis.cancel', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.cancel() })
  expect(mockCancel).toHaveBeenCalledTimes(1)
})

test('speak() cancels any existing speech before speaking', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.speak('First') })
  act(() => { result.current.speak('Second') })
  expect(mockCancel).toHaveBeenCalledTimes(2)
  expect(mockSpeak).toHaveBeenCalledTimes(2)
})
```

### Step 2: Run test — expect FAIL

```bash
npx jest __tests__/hooks/useNarration.test.ts --no-coverage
```
Expected: FAIL — "Cannot find module '@/hooks/useNarration'"

### Step 3: Implement useNarration

Create `src/hooks/useNarration.ts`:
```typescript
'use client'

import { useCallback } from 'react'

export function useNarration() {
  const speak = useCallback((text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.pitch = 1
    utterance.volume = 1
    window.speechSynthesis.speak(utterance)
  }, [])

  const cancel = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
  }, [])

  return { speak, cancel }
}
```

### Step 4: Run test — expect PASS

```bash
npx jest __tests__/hooks/useNarration.test.ts --no-coverage
```
Expected: PASS — 3 tests passing.

### Step 5: Commit

```bash
git add src/hooks/useNarration.ts __tests__/hooks/useNarration.test.ts
git commit -m "feat: add useNarration hook with Web Speech API TTS"
```

---

## Task 5: Build the useIdleReset Hook (TDD)

**Files:**
- Create: `src/hooks/useIdleReset.ts`
- Create: `__tests__/hooks/useIdleReset.test.ts`

### Step 1: Write the failing test

Create `__tests__/hooks/useIdleReset.test.ts`:
```typescript
import { renderHook, act } from '@testing-library/react'
import { useIdleReset } from '@/hooks/useIdleReset'

beforeEach(() => { jest.useFakeTimers() })
afterEach(() => { jest.useRealTimers() })

test('calls onReset after timeout elapses with no activity', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(5001) })
  expect(onReset).toHaveBeenCalledTimes(1)
})

test('does NOT call onReset before timeout', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(4999) })
  expect(onReset).not.toHaveBeenCalled()
})

test('resets timer on user activity', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(4000) })
  act(() => { document.dispatchEvent(new Event('touchstart')) })
  act(() => { jest.advanceTimersByTime(4000) })
  expect(onReset).not.toHaveBeenCalled()
  act(() => { jest.advanceTimersByTime(1001) })
  expect(onReset).toHaveBeenCalledTimes(1)
})
```

### Step 2: Run test — expect FAIL

```bash
npx jest __tests__/hooks/useIdleReset.test.ts --no-coverage
```
Expected: FAIL — "Cannot find module '@/hooks/useIdleReset'"

### Step 3: Implement useIdleReset

Create `src/hooks/useIdleReset.ts`:
```typescript
'use client'

import { useEffect, useRef } from 'react'

interface Options {
  timeoutMs: number
  onReset: () => void
}

export function useIdleReset({ timeoutMs, onReset }: Options) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(onReset, timeoutMs)
  }

  useEffect(() => {
    resetTimer()
    const events = ['touchstart', 'mousedown', 'keydown']
    events.forEach((e) => document.addEventListener(e, resetTimer))
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      events.forEach((e) => document.removeEventListener(e, resetTimer))
    }
  }, [timeoutMs, onReset])
}
```

### Step 4: Run test — expect PASS

```bash
npx jest __tests__/hooks/useIdleReset.test.ts --no-coverage
```
Expected: PASS — 3 tests passing.

### Step 5: Commit

```bash
git add src/hooks/useIdleReset.ts __tests__/hooks/useIdleReset.test.ts
git commit -m "feat: add useIdleReset hook with activity-based timer reset"
```

---

## Task 6: Build the Claude API Route (TDD)

**Files:**
- Create: `src/app/api/chat/route.ts`
- Create: `__tests__/api/chat.test.ts`

### Step 1: Write the failing test

Create `__tests__/api/chat.test.ts`:
```typescript
import { POST } from '@/app/api/chat/route'
import { NextRequest } from 'next/server'

jest.mock('@anthropic-ai/sdk', () => ({
  default: jest.fn().mockImplementation(() => ({
    messages: {
      create: jest.fn().mockResolvedValue({
        content: [{ type: 'text', text: 'This is a test response from Claude.' }],
      }),
    },
  })),
}))

test('POST /api/chat returns Claude response text', async () => {
  const req = new NextRequest('http://localhost/api/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Tell me about your marketing AI' }),
    headers: { 'Content-Type': 'application/json' },
  })
  const res = await POST(req)
  const data = await res.json()
  expect(res.status).toBe(200)
  expect(data.reply).toBe('This is a test response from Claude.')
})

test('POST /api/chat returns 400 if message is missing', async () => {
  const req = new NextRequest('http://localhost/api/chat', {
    method: 'POST',
    body: JSON.stringify({}),
    headers: { 'Content-Type': 'application/json' },
  })
  const res = await POST(req)
  expect(res.status).toBe(400)
})
```

### Step 2: Run test — expect FAIL

```bash
npx jest __tests__/api/chat.test.ts --no-coverage
```
Expected: FAIL — "Cannot find module '@/app/api/chat/route'"

### Step 3: Implement the API route

Create `src/app/api/chat/route.ts`:
```typescript
import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { CLAUDE_SYSTEM_PROMPT } from '@/content/content'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { message } = body

  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'message is required' }, { status: 400 })
  }

  const response = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 300,
    system: CLAUDE_SYSTEM_PROMPT,
    messages: [{ role: 'user', content: message }],
  })

  const reply = response.content[0].type === 'text' ? response.content[0].text : ''
  return NextResponse.json({ reply })
}
```

### Step 4: Run test — expect PASS

```bash
npx jest __tests__/api/chat.test.ts --no-coverage
```
Expected: PASS — 2 tests passing.

### Step 5: Commit

```bash
git add src/app/api/chat/route.ts __tests__/api/chat.test.ts
git commit -m "feat: add Claude API route with system prompt and input validation"
```

---

## Task 7: Build the Screen State Machine (Main Page)

**Files:**
- Modify: `src/app/page.tsx`

### Step 1: Replace src/app/page.tsx

```typescript
'use client'

import { useState, useCallback } from 'react'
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

  const goToScreen = useCallback((screen: ScreenId) => {
    cancel()
    setCurrentScreen(screen)
    if (NARRATION_SCRIPTS[screen]) {
      setTimeout(() => speak(NARRATION_SCRIPTS[screen]), 500)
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
```

### Step 2: Verify TypeScript compiles (components don't exist yet — expect TS errors, that's fine for now)

```bash
npx tsc --noEmit 2>&1 | head -20
```
Expected: Errors about missing modules (screens, ui) — this is expected. We'll fix in next tasks.

### Step 3: Commit

```bash
git add src/app/page.tsx
git commit -m "feat: add main kiosk page with screen state machine and AnimatePresence"
```

---

## Task 8: Build the BottomNav Component (TDD)

**Files:**
- Create: `src/components/ui/BottomNav.tsx`
- Create: `__tests__/components/BottomNav.test.tsx`

### Step 1: Write the failing test

Create `__tests__/components/BottomNav.test.tsx`:
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import BottomNav from '@/components/ui/BottomNav'

const defaultProps = {
  current: 'marketing' as const,
  onNavigate: jest.fn(),
  onNext: jest.fn(),
  onBack: jest.fn(),
}

test('renders Next and Back buttons', () => {
  render(<BottomNav {...defaultProps} />)
  expect(screen.getByText('Next')).toBeInTheDocument()
  expect(screen.getByText('Back')).toBeInTheDocument()
})

test('calls onNext when Next is clicked', () => {
  render(<BottomNav {...defaultProps} />)
  fireEvent.click(screen.getByText('Next'))
  expect(defaultProps.onNext).toHaveBeenCalledTimes(1)
})

test('calls onBack when Back is clicked', () => {
  render(<BottomNav {...defaultProps} />)
  fireEvent.click(screen.getByText('Back'))
  expect(defaultProps.onBack).toHaveBeenCalledTimes(1)
})

test('renders the three pillar navigation dots', () => {
  render(<BottomNav {...defaultProps} />)
  expect(screen.getByLabelText('Marketing AI')).toBeInTheDocument()
  expect(screen.getByLabelText('Creative AI')).toBeInTheDocument()
  expect(screen.getByLabelText('Sales AI')).toBeInTheDocument()
})
```

### Step 2: Run test — expect FAIL

```bash
npx jest __tests__/components/BottomNav.test.tsx --no-coverage
```
Expected: FAIL — "Cannot find module"

### Step 3: Implement BottomNav

Create `src/components/ui/BottomNav.tsx`:
```typescript
'use client'

import { ScreenId, PILLAR_ICONS } from '@/content/content'

interface Props {
  current: ScreenId
  onNavigate: (s: ScreenId) => void
  onNext: () => void
  onBack: () => void
}

export default function BottomNav({ current, onNavigate, onNext, onBack }: Props) {
  const pillars: ScreenId[] = ['marketing', 'creative', 'sales']

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 bg-navy-light flex items-center justify-between px-8 border-t border-white/10">
      <button
        onClick={onBack}
        className="text-white/70 hover:text-white text-lg font-semibold transition-colors"
      >
        ← Back
      </button>

      <div className="flex items-center gap-6">
        {PILLAR_ICONS.map((pillar) => (
          <button
            key={pillar.id}
            aria-label={pillar.label}
            onClick={() => onNavigate(pillar.id as ScreenId)}
            className={`flex flex-col items-center gap-1 transition-all ${
              current === pillar.id ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-70'
            }`}
          >
            <span className="text-2xl">{pillar.icon}</span>
            <span className="text-xs text-teal font-semibold">{pillar.label}</span>
          </button>
        ))}
      </div>

      <button
        onClick={onNext}
        className="bg-teal text-navy font-bold px-6 py-2 rounded-full hover:bg-teal/90 transition-colors"
      >
        Next →
      </button>
    </nav>
  )
}
```

### Step 4: Run test — expect PASS

```bash
npx jest __tests__/components/BottomNav.test.tsx --no-coverage
```
Expected: PASS — 4 tests passing.

### Step 5: Commit

```bash
git add src/components/ui/BottomNav.tsx __tests__/components/BottomNav.test.tsx
git commit -m "feat: add BottomNav with pillar dots and next/back navigation"
```

---

## Task 9: Build AskMeButton and AskMeModal (TDD)

**Files:**
- Create: `src/components/ui/AskMeButton.tsx`
- Create: `src/components/ui/AskMeModal.tsx`
- Create: `__tests__/components/AskMeModal.test.tsx`

### Step 1: Write the failing test

Create `__tests__/components/AskMeModal.test.tsx`:
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import AskMeModal from '@/components/ui/AskMeModal'

global.fetch = jest.fn().mockResolvedValue({
  ok: true,
  json: async () => ({ reply: 'Our marketing AI optimises your campaigns 24/7.' }),
})

const mockSpeak = jest.fn()
Object.defineProperty(window, 'speechSynthesis', {
  value: { speak: mockSpeak, cancel: jest.fn(), speaking: false },
  writable: true,
})
;(global as any).SpeechSynthesisUtterance = jest.fn().mockImplementation((text) => ({ text }))

test('renders nothing when closed', () => {
  const { container } = render(<AskMeModal isOpen={false} onClose={jest.fn()} />)
  expect(container.firstChild).toBeNull()
})

test('renders input when open', () => {
  render(<AskMeModal isOpen={true} onClose={jest.fn()} />)
  expect(screen.getByPlaceholderText(/ask me anything/i)).toBeInTheDocument()
})

test('submits question and shows reply', async () => {
  render(<AskMeModal isOpen={true} onClose={jest.fn()} />)
  const input = screen.getByPlaceholderText(/ask me anything/i)
  fireEvent.change(input, { target: { value: 'What does marketing AI do?' } })
  fireEvent.submit(input.closest('form')!)
  await waitFor(() => {
    expect(screen.getByText(/optimises your campaigns/i)).toBeInTheDocument()
  })
})

test('calls onClose when close button clicked', () => {
  const onClose = jest.fn()
  render(<AskMeModal isOpen={true} onClose={onClose} />)
  fireEvent.click(screen.getByLabelText('Close'))
  expect(onClose).toHaveBeenCalledTimes(1)
})
```

### Step 2: Run test — expect FAIL

```bash
npx jest __tests__/components/AskMeModal.test.tsx --no-coverage
```
Expected: FAIL

### Step 3: Create AskMeButton

Create `src/components/ui/AskMeButton.tsx`:
```typescript
'use client'

interface Props { onClick: () => void }

export default function AskMeButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="absolute bottom-24 right-8 bg-teal text-navy font-bold px-5 py-3 rounded-full shadow-lg hover:bg-teal/90 transition-all animate-pulse-glow text-sm"
    >
      💬 Ask me anything
    </button>
  )
}
```

### Step 4: Create AskMeModal

Create `src/components/ui/AskMeModal.tsx`:
```typescript
'use client'

import { useState, useRef } from 'react'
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
  const formRef = useRef<HTMLFormElement>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setReply('')
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question }),
    })
    const data = await res.json()
    setReply(data.reply)
    speak(data.reply)
    setLoading(false)
    setQuestion('')
  }

  return (
    <div className="absolute inset-0 bg-navy/90 backdrop-blur-sm flex items-center justify-center z-50 p-8">
      <div className="bg-navy-light border border-teal/30 rounded-2xl p-8 w-full max-w-2xl shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-teal">Ask me anything</h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="text-white/50 hover:text-white text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="flex gap-3 mb-6">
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
```

### Step 5: Run test — expect PASS

```bash
npx jest __tests__/components/AskMeModal.test.tsx --no-coverage
```
Expected: PASS — 4 tests passing.

### Step 6: Commit

```bash
git add src/components/ui/AskMeButton.tsx src/components/ui/AskMeModal.tsx __tests__/components/AskMeModal.test.tsx
git commit -m "feat: add AskMeButton and AskMeModal with Claude API integration"
```

---

## Task 10: Build the Idle Screen

**Files:**
- Create: `src/components/screens/IdleScreen.tsx`

### Step 1: Create IdleScreen

```typescript
'use client'

import { motion } from 'framer-motion'

export default function IdleScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-navy relative overflow-hidden">
      {/* Ambient particle glow */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-teal/10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Logo area */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Teal glow ring */}
        <motion.div
          className="w-64 h-64 rounded-full border-2 border-teal/40 flex items-center justify-center"
          animate={{ boxShadow: ['0 0 20px #00B4D840', '0 0 80px #00B4D860', '0 0 20px #00B4D840'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="text-center">
            <p className="text-5xl font-black tracking-widest text-white">SIRONA</p>
            <p className="text-teal text-sm tracking-[0.3em] font-semibold mt-1">AESTHETICS</p>
          </div>
        </motion.div>

        <motion.p
          className="text-white/40 text-lg tracking-widest font-medium"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          TAP ANYWHERE TO BEGIN
        </motion.p>
      </motion.div>
    </div>
  )
}
```

### Step 2: Verify it renders

```bash
npm run dev
```
Navigate to `http://localhost:3000` — you should see the idle screen with the Sirona logo and glow animation.

### Step 3: Commit

```bash
git add src/components/screens/IdleScreen.tsx
git commit -m "feat: add IdleScreen with ambient glow animation"
```

---

## Task 11: Build the Intro Screen

**Files:**
- Create: `src/components/screens/IntroScreen.tsx`

### Step 1: Create IntroScreen

```typescript
'use client'

import { motion } from 'framer-motion'
import { PILLAR_ICONS } from '@/content/content'

export default function IntroScreen() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-navy px-12 pb-20">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-4">INTRODUCING</p>
        <h1 className="text-6xl font-black text-white tracking-tight">
          THE SIRONA<br />
          <span className="text-teal">AI PLATFORM</span>
        </h1>
        <p className="text-white/50 text-xl mt-6 max-w-xl mx-auto leading-relaxed">
          Three AI agent systems working around the clock to grow your aesthetic clinic — without adding to your team.
        </p>
      </motion.div>

      <div className="flex gap-12 items-center justify-center">
        {PILLAR_ICONS.map((pillar, i) => (
          <motion.div
            key={pillar.id}
            className="flex flex-col items-center gap-4 w-48"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.25 }}
          >
            <div className="w-24 h-24 rounded-2xl border border-teal/40 bg-teal/5 flex items-center justify-center text-4xl shadow-lg">
              {pillar.icon}
            </div>
            <p className="text-white font-bold text-center leading-tight">{pillar.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

### Step 2: Commit

```bash
git add src/components/screens/IntroScreen.tsx
git commit -m "feat: add IntroScreen with animated pillar icons"
```

---

## Task 12: Build the Marketing AI Screen

**Files:**
- Create: `src/components/screens/MarketingScreen.tsx`

### Step 1: Create MarketingScreen

```typescript
'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { MARKETING_METRICS } from '@/content/content'

function MetricCounter({ label, value, prefix = '', suffix = '', direction = 'up' }: {
  label: string; value: number; prefix?: string; suffix?: string; direction?: 'up' | 'down'
}) {
  const count = useMotionValue(direction === 'down' ? value * 3 : 0)
  const rounded = useTransform(count, (v) =>
    prefix + (Number.isInteger(value) ? Math.round(v) : v.toFixed(2)) + suffix
  )

  useEffect(() => {
    const controls = animate(count, value, { duration: 2.5, ease: 'easeOut' })
    return controls.stop
  }, [])

  return (
    <div className="bg-navy-light border border-teal/20 rounded-2xl p-6 flex flex-col gap-2">
      <p className="text-white/50 text-sm font-semibold tracking-wider uppercase">{label}</p>
      <motion.p className="text-teal font-black text-5xl">{rounded}</motion.p>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
        <p className="text-white/30 text-xs">Live optimising</p>
      </div>
    </div>
  )
}

export default function MarketingScreen() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3">AI AGENT 01</p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Your Ads, Optimised<br />
          <span className="text-teal">24/7 Without Lifting a Finger</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 max-w-2xl leading-relaxed">
          Our marketing agents monitor your Google and Meta campaigns in real time — adjusting bids, reallocating budget, and improving targeting faster than any human team ever could.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 gap-5 max-w-3xl">
        {MARKETING_METRICS.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
          >
            <MetricCounter {...metric} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

### Step 2: Commit

```bash
git add src/components/screens/MarketingScreen.tsx
git commit -m "feat: add MarketingScreen with animated live metric counters"
```

---

## Task 13: Build the Creative AI Screen

**Files:**
- Create: `src/components/screens/CreativeScreen.tsx`

### Step 1: Create CreativeScreen

```typescript
'use client'

import { motion } from 'framer-motion'

const MOCK_CREATIVES = [
  { bg: 'from-teal/20 to-navy', label: 'IV Drip Campaign', tag: 'Video Ad', time: '2.3s to generate' },
  { bg: 'from-purple-900/40 to-navy', label: 'Skin Treatment', tag: 'Carousel Ad', time: '1.8s to generate' },
  { bg: 'from-teal/10 to-navy-light', label: 'PB Serum Launch', tag: 'Story Ad', time: '3.1s to generate' },
  { bg: 'from-blue-900/40 to-navy', label: 'Re-engagement', tag: 'Static Ad', time: '1.2s to generate' },
  { bg: 'from-teal/15 to-navy', label: 'Consultation Offer', tag: 'Video Ad', time: '2.7s to generate' },
  { bg: 'from-indigo-900/40 to-navy', label: 'Summer Campaign', tag: 'Reel Ad', time: '2.0s to generate' },
]

export default function CreativeScreen() {
  return (
    <div className="w-full h-full flex flex-col justify-center px-12 pb-20">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3">AI AGENT 02</p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Scroll-Stopping Content.<br />
          <span className="text-teal">Without the Shoot.</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 max-w-2xl">
          Our creative AI produces on-brand ad content at a volume and speed your competitors simply cannot match.
        </p>
      </motion.div>

      <div className="grid grid-cols-3 gap-4 max-w-4xl">
        {MOCK_CREATIVES.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
            className={`bg-gradient-to-br ${c.bg} border border-teal/20 rounded-2xl p-5 flex flex-col gap-3`}
          >
            <div className="bg-white/5 rounded-xl h-24 flex items-center justify-center">
              <span className="text-3xl">✨</span>
            </div>
            <div>
              <p className="text-white font-semibold text-sm">{c.label}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-teal text-xs font-bold">{c.tag}</span>
                <span className="text-white/30 text-xs">{c.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

### Step 2: Commit

```bash
git add src/components/screens/CreativeScreen.tsx
git commit -m "feat: add CreativeScreen with AI creative grid"
```

---

## Task 14: Build the Sales AI Screen

**Files:**
- Create: `src/components/screens/SalesScreen.tsx`

### Step 1: Create SalesScreen

```typescript
'use client'

import { motion } from 'framer-motion'
import { SALES_CHAT_MESSAGES } from '@/content/content'
import { useEffect, useState } from 'react'

export default function SalesScreen() {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    SALES_CHAT_MESSAGES.forEach((msg, i) => {
      setTimeout(() => setVisibleCount(i + 1), msg.delay + 600)
    })
  }, [])

  return (
    <div className="w-full h-full flex items-center justify-center px-12 pb-20 gap-16">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 max-w-lg"
      >
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-3">AI AGENT 03</p>
        <h2 className="text-5xl font-black text-white leading-tight">
          Every Lead Answered<br />
          <span className="text-teal">in Under 10 Seconds.</span>
        </h2>
        <p className="text-white/50 text-xl mt-4 leading-relaxed">
          Day or night. Text, calls, and email. Our sales agents book consultations, collect deposits, re-engage dormant clients, and follow up post-treatment — automatically.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {[
            { icon: '⚡', label: 'Answers in <10s' },
            { icon: '📅', label: 'Books consultations' },
            { icon: '💷', label: 'Collects deposits' },
            { icon: '🔄', label: 'Re-engages clients' },
          ].map((feat) => (
            <div key={feat.label} className="flex items-center gap-3 bg-teal/5 border border-teal/20 rounded-xl p-3">
              <span className="text-xl">{feat.icon}</span>
              <span className="text-white/70 text-sm font-semibold">{feat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Simulated chat */}
      <div className="w-80 bg-navy-light border border-teal/20 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-teal/10 px-4 py-3 flex items-center gap-3 border-b border-teal/20">
          <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <p className="text-teal text-sm font-bold">Sirona AI Agent · Online</p>
        </div>
        <div className="p-4 flex flex-col gap-3 min-h-64">
          {SALES_CHAT_MESSAGES.slice(0, visibleCount).map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === 'lead' ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                msg.from === 'lead'
                  ? 'bg-white/10 text-white/80'
                  : 'bg-teal text-navy font-medium'
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </div>
        {visibleCount >= 2 && (
          <div className="px-4 pb-3">
            <p className="text-white/20 text-xs text-right">
              ⚡ Response time: 8 seconds
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
```

### Step 2: Commit

```bash
git add src/components/screens/SalesScreen.tsx
git commit -m "feat: add SalesScreen with animated chat thread simulation"
```

---

## Task 15: Build the CTA Screen

**Files:**
- Create: `src/components/screens/CTAScreen.tsx`

### Step 1: Install QR code library

```bash
npm install qrcode.react
```

### Step 2: Create CTAScreen

```typescript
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
        <p className="text-teal text-sm tracking-[0.4em] font-semibold mb-4">READY TO GROW?</p>
        <h2 className="text-6xl font-black text-white leading-tight">
          Put Your Clinic<br />
          <span className="text-teal">on Autopilot.</span>
        </h2>
        <p className="text-white/50 text-xl mt-6 max-w-xl mx-auto leading-relaxed">
          Scan the code below to learn more or speak to our team right here at the booth today.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="relative"
      >
        <motion.div
          className="absolute inset-0 rounded-3xl"
          animate={{ boxShadow: ['0 0 30px #00B4D840', '0 0 80px #00B4D870', '0 0 30px #00B4D840'] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
        <div className="bg-white p-6 rounded-3xl">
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
```

### Step 3: Commit

```bash
git add src/components/screens/CTAScreen.tsx
git commit -m "feat: add CTAScreen with QR code and pulsing glow effect"
```

---

## Task 16: Full Integration Test

### Step 1: Run all tests

```bash
npx jest --no-coverage
```
Expected: All tests pass.

### Step 2: Run the dev server and manually verify each screen

```bash
npm run dev
```

**Check list:**
- [ ] Idle screen loads with glow animation
- [ ] Tap/click anywhere → Intro screen animates in, voice narrates
- [ ] Next button → Marketing screen, counters animate, voice narrates
- [ ] Next → Creative screen with content grid
- [ ] Next → Sales screen with chat animation
- [ ] Next → CTA screen with glowing QR code
- [ ] Back button works on all screens
- [ ] Pillar dots jump directly to correct screen
- [ ] "Ask me anything" button opens modal
- [ ] Typing a question and submitting returns a Claude response (requires `.env.local` with real key)
- [ ] Leaving the kiosk idle for 90 seconds resets to Idle screen

### Step 3: Fix any issues found during manual testing

### Step 4: Build for production

```bash
npm run build
```
Expected: Build completes with no errors.

### Step 5: Final commit

```bash
git add -A
git commit -m "feat: complete Sirona AI kiosk — all screens, voice narration, Claude Q&A"
```

---

## Task 17: Deploy to Vercel

### Step 1: Push to GitHub

Create a new private repo on GitHub named `sirona-ai-kiosk`, then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/sirona-ai-kiosk.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
2. Select `sirona-ai-kiosk`
3. Add environment variable: `ANTHROPIC_API_KEY` = your key
4. Click Deploy

### Step 3: Update QR code URL

In `src/content/content.ts`, update `CTA_QR_CODE_URL` to the actual booking URL or Vercel deployment URL.

Commit and push — Vercel auto-redeploys.

### Step 4: Test on tablet

Open the Vercel URL on the conference tablet, add to home screen (full-screen kiosk mode).

---

## Before the Conference — Swap Real Assets

Open `src/content/content.ts` and update:
- `MARKETING_METRICS` — real ROAS, cost per lead, spend numbers
- `SALES_CHAT_MESSAGES` — real conversation example
- `CTA_QR_CODE_URL` — real booking page URL
- Replace `✨` placeholder icons in `CreativeScreen` with real ad creative images
- Add Sirona logo SVG to `/public/sirona-logo.svg` and reference in `IdleScreen`
