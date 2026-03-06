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
    "Welcome to Sirona Aesthetics. We build AI agents that work for your clinic around the clock — in marketing, content, and sales. Let me show you what that looks like. Tap the Next button to explore our Marketing AI.",
  marketing:
    "Our marketing agents monitor your Google and Meta campaigns 24 hours a day, 7 days a week. They adjust bids, reallocate budget, and optimise targeting in real time — faster and more precisely than any human team ever could. Tap Next to see our Creative AI.",
  creative:
    "What you're seeing right now are real campaigns produced by Sirona's Creative AI — Fotona faceflifts, laser hair removal, hydrafacials — generated in under five seconds, at £28 each. No photographers, no agencies, no delays. Tap Next to discover our Sales AI.",
  sales:
    "Every lead that comes in is answered in under 10 seconds — by text, call, or email. Our sales agents book consultations, collect deposits, re-engage dormant clients, and follow up after treatments. An entire sales team, running 24/7. Tap Next to see how to get started.",
  cta:
    "This is what it looks like when AI works for your business. If you're ready to put your clinic on autopilot, scan the code below or speak to our team today.",
}

export const MARKETING_METRICS = [
  { label: 'Average ROAS', value: 8.4, suffix: '×', prefix: '' },
  { label: 'Cost Per Lead', value: 3.20, suffix: '', prefix: '£', direction: 'down' as const },
  { label: 'Hours Saved / Week', value: 13, suffix: 'hrs', prefix: '' },
  { label: 'Monthly Spend Managed', value: 47320, suffix: '', prefix: '£' },
]

export const SALES_CHAT_MESSAGES = [
  { from: 'lead', text: "Hi, I'm interested in IV Drip Therapy. How much does it cost?", delay: 0 },
  { from: 'ai', text: "Hi! Thank you for reaching out to Sirona Aesthetics 😊 Our IV Drip Therapy starts from £150. I'd love to book you in for a free consultation — are you available this week?", delay: 2000 },
  { from: 'lead', text: "Yes, Thursday works!", delay: 4500 },
  { from: 'ai', text: "Perfect! I've booked you in for Thursday at 2pm. I'll send a confirmation and a small deposit link to secure your spot. See you then! ✨", delay: 6000 },
]

export const PILLAR_ICONS = [
  { id: 'marketing', label: 'Marketing AI', icon: 'marketing' },
  { id: 'creative', label: 'Creative AI', icon: 'creative' },
  { id: 'sales', label: 'Sales AI', icon: 'sales' },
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

export const CTA_QR_CODE_URL = 'https://link.sironaaesthetics.co.uk/widget/bookings/free-20-mint-online-consultation'
export const IDLE_TIMEOUT_MS = 90000

export const MARKETING_STATS = [
  { value: '21×', label: 'more likely to qualify a lead responding in 5 min vs 30 min', source: 'MIT / Harvard Business Review' },
  { value: '45%', label: 'ROAS improvement with AI ad creative', source: 'Meta Case Study' },
  { value: '22%', label: 'better ROAS with Meta Advantage+ AI campaigns', source: 'Meta Internal Data' },
  { value: '13hrs', label: 'saved per week per marketer using AI tools', source: 'ActiveCampaign' },
]

export const CREATIVE_STATS = [
  { value: '80%', label: 'reduction in video production time with AI', source: 'vidBoard.ai' },
  { value: '90%', label: 'cost saving vs traditional agency production', source: 'Industry Research' },
  { value: '79%', label: 'more ad spend going to AI-generated content', source: 'NetInfluencer' },
  { value: '40%', label: 'growth in beauty video content views', source: 'Sprinklr 2025' },
]

export const SALES_STATS = [
  { value: '63%', label: 'of businesses never respond to web leads at all', source: 'RevenueHero' },
  { value: '78%', label: 'of customers buy from the company that responds first', source: 'Vendasta' },
  { value: '391%', label: 'more conversions when responding within 1 minute', source: 'Setter AI' },
  { value: '29hrs', label: 'average industry lead response time', source: 'Prospeo' },
]

export const UK_MARKET_STATS = {
  marketValue: '£3.2B',
  growth: '14.3%',
  procedures: '+23%',
  touchpoints: '11',
}

export const ROI_STATS = [
  { value: '£3.70', label: 'returned for every £1 invested in AI', source: 'Multiple Studies' },
  { value: '670%', label: 'ROI documented from AI lead management', source: 'Forrester / Drift' },
  { value: '32%', label: 'reduction in operational costs with AI', source: 'Integranxt' },
  { value: '91%', label: 'of AI-using businesses report revenue lift', source: 'Colorwhistle' },
]
