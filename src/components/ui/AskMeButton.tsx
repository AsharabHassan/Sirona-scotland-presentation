'use client'

interface Props {
  onClick: () => void
}

export default function AskMeButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="absolute bottom-24 right-8 bg-teal text-navy font-bold px-5 py-3 rounded-full shadow-lg hover:bg-teal/90 transition-all animate-pulse-glow text-sm z-10"
    >
      💬 Ask me anything
    </button>
  )
}
