'use client'

import { ScreenId, PILLAR_ICONS } from '@/content/content'

interface Props {
  current: ScreenId
  onNavigate: (s: ScreenId) => void
  onNext: () => void
  onBack: () => void
}

export default function BottomNav({ current, onNavigate, onNext, onBack }: Props) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 flex items-center justify-between px-10"
      style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: 'rgba(26,31,60,0.8)', backdropFilter: 'blur(12px)' }}>

      <button
        onClick={onBack}
        className="font-ui text-white/30 hover:text-white text-sm tracking-widest uppercase transition-colors px-4 py-2"
      >
        ← Back
      </button>

      <div className="flex items-center gap-8">
        {PILLAR_ICONS.map((pillar) => {
          const active = current === pillar.id
          return (
            <button
              key={pillar.id}
              aria-label={pillar.label}
              onClick={() => onNavigate(pillar.id as ScreenId)}
              className={`flex flex-col items-center gap-1.5 transition-all ${active ? 'opacity-100' : 'opacity-25 hover:opacity-50'}`}
            >
              <div className={`w-1.5 h-1.5 rounded-full transition-all ${active ? 'bg-teal shadow-[0_0_8px_#00B4D8]' : 'bg-white/30'}`} />
              <span className={`font-ui text-[10px] tracking-widest uppercase transition-colors ${active ? 'text-teal' : 'text-white/30'}`}>
                {pillar.label.replace(' AI', '')}
              </span>
            </button>
          )
        })}
      </div>

      <button
        onClick={onNext}
        className="font-ui text-xs tracking-widest uppercase border border-teal/40 text-teal px-6 py-2.5 rounded-full hover:bg-teal hover:text-navy transition-all"
      >
        Next →
      </button>
    </nav>
  )
}
