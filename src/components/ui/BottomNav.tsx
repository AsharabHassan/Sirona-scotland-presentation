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
        className="text-white/70 hover:text-white text-lg font-semibold transition-colors px-4 py-2"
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
