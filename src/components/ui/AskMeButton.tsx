'use client'

interface Props { onClick: () => void }

export default function AskMeButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="absolute bottom-20 md:bottom-24 right-4 md:right-8 font-ui text-xs tracking-widest uppercase border border-teal/40 text-teal px-4 md:px-5 py-2 md:py-2.5 rounded-full hover:bg-teal hover:text-navy transition-all z-20"
      style={{ backdropFilter: 'blur(8px)', background: 'rgba(0,180,216,0.05)' }}
    >
      Ask AI ✦
    </button>
  )
}
