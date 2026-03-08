'use client'

import { ScreenId, PILLAR_ICONS } from '@/content/content'
import { MarketingIcon, CreativeIcon, SalesIcon } from '@/components/ui/Icons'

const ICON_COMPONENTS = {
  marketing: MarketingIcon,
  creative: CreativeIcon,
  sales: SalesIcon,
}

interface Props {
  current: ScreenId
  onNavigate: (s: ScreenId) => void
  onNext: () => void
  onBack: () => void
}

export default function BottomNav({ current, onNavigate, onNext, onBack }: Props) {
  return (
    <nav
      className="absolute bottom-0 left-0 right-0 z-30 flex flex-col md:flex-row md:items-center md:justify-between md:h-20 md:px-10"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(26,31,60,0.95)',
        backdropFilter: 'blur(16px)',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* Mobile layout: two rows — icons on top, back/next on bottom */}
      <div className="flex md:hidden flex-col w-full">
        {/* Row 1: pillar icon tabs */}
        <div className="flex items-center justify-center gap-8 px-4 pt-2 pb-1">
          {PILLAR_ICONS.map((pillar) => {
            const active = current === pillar.id
            const IconComponent = ICON_COMPONENTS[pillar.id as keyof typeof ICON_COMPONENTS]
            return (
              <button
                key={pillar.id}
                aria-label={pillar.label}
                onClick={() => onNavigate(pillar.id as ScreenId)}
                className={`flex flex-col items-center gap-0.5 transition-all duration-300 ${active ? 'opacity-100' : 'opacity-25 hover:opacity-50'}`}
              >
                <IconComponent className={`w-5 h-5 transition-colors duration-300 ${active ? 'text-teal' : 'text-white'}`} />
                <span className={`font-ui text-[8px] tracking-[0.15em] uppercase transition-colors ${active ? 'text-teal' : 'text-white/40'}`}>
                  {pillar.label.replace(' AI', '')}
                </span>
              </button>
            )
          })}
        </div>

        {/* Row 2: back and next */}
        <div className="flex items-center justify-between px-4 py-2">
          <button
            onClick={onBack}
            className="font-ui text-white/35 hover:text-white/70 text-[11px] tracking-widest uppercase transition-colors px-3 py-1.5"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="font-ui text-[11px] tracking-widest uppercase border border-teal/40 text-teal px-5 py-1.5 rounded-full hover:bg-teal hover:text-navy transition-all duration-200 min-w-[80px] text-center"
          >
            Next →
          </button>
        </div>
      </div>

      {/* Desktop layout: single row */}
      <div className="hidden md:flex items-center justify-between w-full">
        <button
          onClick={onBack}
          className="font-ui text-white/25 hover:text-white/70 text-xs tracking-widest uppercase transition-colors px-4 py-2"
        >
          ← Back
        </button>

        <div className="flex items-center gap-10">
          {PILLAR_ICONS.map((pillar) => {
            const active = current === pillar.id
            const IconComponent = ICON_COMPONENTS[pillar.id as keyof typeof ICON_COMPONENTS]
            return (
              <button
                key={pillar.id}
                aria-label={pillar.label}
                onClick={() => onNavigate(pillar.id as ScreenId)}
                className={`flex flex-col items-center gap-1 transition-all duration-300 ${active ? 'opacity-100' : 'opacity-20 hover:opacity-50'}`}
              >
                <IconComponent className={`w-5 h-5 transition-colors duration-300 ${active ? 'text-teal' : 'text-white'}`} />
                <span className={`font-ui text-[9px] tracking-[0.2em] uppercase transition-colors ${active ? 'text-teal' : 'text-white/50'}`}>
                  {pillar.label.replace(' AI', '')}
                </span>
              </button>
            )
          })}
        </div>

        <button
          onClick={onNext}
          className="font-ui text-xs tracking-widest uppercase border border-teal/30 text-teal px-6 py-2.5 rounded-full hover:bg-teal hover:text-navy transition-all duration-200"
        >
          Next →
        </button>
      </div>
    </nav>
  )
}
