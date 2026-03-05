# Sirona Aesthetics — AI Kiosk Web App Design
**Date:** 2026-03-05
**Status:** Approved
**Context:** Scottish Aesthetics Conference — Booth Kiosk

---

## Overview

A full-screen, voice-narrated kiosk web app that acts as an AI sales agent for Sirona Aesthetics. Visitors at the conference booth experience a cinematic, scripted presentation of Sirona's three AI agent products, narrated by Claude. A floating "Ask me anything" button enables live conversational Q&A at any point.

---

## 1. Screen Flow

```
[1. IDLE] → [2. INTRO] → [3. MARKETING AI] → [4. CREATIVE AI] → [5. SALES AI] → [6. CTA]
                                ↑___________________↑___________________↑
                                          (Back navigation)
```

### Screen Descriptions

| # | Screen | Purpose |
|---|--------|---------|
| 1 | **Idle / Splash** | Sirona logo, ambient teal glow animation, "Tap anywhere to begin". Auto-resets after 90s of inactivity. |
| 2 | **Intro** | AI voice introduces Sirona and the 3 pillars. Three glowing icons appear one by one. |
| 3 | **Marketing AI** | Animated dashboard mockup showing real-time campaign optimisation. Live metric counters. |
| 4 | **Creative AI** | Scrolling grid of AI-generated ad creatives. Speed and volume messaging. |
| 5 | **Sales & Re-engagement AI** | Simulated chat thread — lead arrives, AI responds in under 10 seconds. |
| 6 | **CTA** | QR code to book a call. Contact input. "Put your clinic on autopilot" closing message. |

---

## 2. Technical Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js 14 (App Router) + TypeScript | SSR for API security, fast builds, Vercel-ready |
| Styling | Tailwind CSS | Rapid utility-first styling, dark mode native |
| Animations | Framer Motion | Screen transitions, counter animations, glow effects |
| Voice Narration | Web Speech API (browser TTS) | Zero latency, free, works offline |
| AI Conversation | Claude API (claude-sonnet-4-6) via Next.js API route | Secure key handling, conversational Q&A |
| Deployment | Vercel | Instant deploy, accessible via URL / QR code |

### Architecture Notes
- No dedicated backend — Claude API calls proxied through Next.js `/api/chat` route (API key never exposed to browser)
- Fully client-side navigation between screens (no page reloads)
- Content (copy, metrics, images) stored in a single `content.ts` config file for easy swapping before the conference

---

## 3. Visual Design

### Colour Palette
| Role | Colour | Hex |
|------|--------|-----|
| Background | Deep Navy | `#1A1F3C` |
| Primary Text | White | `#FFFFFF` |
| Accent / CTA / Metrics | Teal / Cyan | `#00B4D8` |
| Subtle depth | Navy gradient | `#1A1F3C → #232847` |

### Typography
- **Headlines:** Montserrat Bold, 60–80px, all-caps
- **Body / Subheads:** Montserrat Regular, 18–22px
- **Metric Numbers:** Montserrat ExtraBold, 100–140px, teal

### Visual Elements Per Screen
| Screen | Hero Visual |
|--------|-------------|
| Idle | Sirona logo centred, slow teal pulse ring, drifting particles |
| Intro | Three pillar icons animate in one by one |
| Marketing AI | Animated ad dashboard — ROAS counter, spend optimiser |
| Creative AI | Scrolling grid of AI-generated ad creatives |
| Sales AI | Live chat thread simulation — 8-second response |
| CTA | Large QR code with teal glow border |

### Navigation (persistent bottom bar)
- Three pillar icons as quick-jump dots
- Screen progress indicator
- `Ask me anything` button — teal, bottom-right corner, always visible

---

## 4. AI Voice & Conversation Design

### Narration Scripts

**Intro:**
> "Welcome to Sirona Aesthetics. We build AI agents that work for your clinic around the clock — in marketing, content, and sales. Let me show you what that looks like."

**Marketing AI:**
> "Our marketing agents monitor your Google and Meta campaigns 24 hours a day, 7 days a week. They adjust bids, reallocate budget, and optimise targeting in real time — faster and more precisely than any human team ever could."

**Creative AI:**
> "Forget booking shoots. Our creative AI produces scroll-stopping ad content at a speed that puts your competitors in the dust. New creatives, on-brand, ready to run — without you lifting a finger."

**Sales & Re-engagement AI:**
> "Every lead that comes in is answered in under 10 seconds — by text, call, or email. Our sales agents book consultations, collect deposits, re-engage dormant clients, and follow up after treatments. An entire sales team, running 24/7."

**CTA:**
> "This is what it looks like when AI works for your business. If you're ready to put your clinic on autopilot, scan the code below or speak to our team today."

### "Ask me anything" — Claude System Prompt

Claude is primed with:
- Full product knowledge of all 3 Sirona AI agent types
- Common objections and responses (cost, trust, setup complexity)
- UK aesthetics clinic pain points and language
- Response length: 2–4 sentences max (kiosk context)
- Always end by guiding toward booking a call or speaking to the team
- Tone: confident, warm, clinical — never pushy or salesy
- UK English spelling throughout

---

## 5. Content Strategy

**Real assets to be provided:**
- Sirona logo (SVG preferred)
- Brand colours confirmed from source files
- Key stats / real campaign results (ROAS, response times, lead conversion rates)

**Placeholder content (to be swapped pre-conference):**
- Metric numbers on dashboard
- Ad creative examples
- QR code destination URL

All swappable content lives in `/src/content/content.ts`.

---

## 6. Approved Approach

**Approach A — "The Guided Tour"** was selected.

Scripted, voice-narrated presentation with tap Next/Back navigation. Claude voice creates a live AI demo moment that itself demonstrates the product being sold. Floating conversational Q&A available at all times without breaking the main flow.
