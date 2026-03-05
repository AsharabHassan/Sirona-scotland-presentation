export function MarketingIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bar chart with upward trend line */}
      <rect x="4" y="28" width="7" height="16" rx="1" fill="currentColor" opacity="0.4"/>
      <rect x="14" y="20" width="7" height="24" rx="1" fill="currentColor" opacity="0.6"/>
      <rect x="24" y="12" width="7" height="32" rx="1" fill="currentColor" opacity="0.8"/>
      <rect x="34" y="6" width="7" height="38" rx="1" fill="currentColor"/>
      {/* Trend arrow */}
      <path d="M6 30 L16 22 L26 14 L36 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
      <path d="M32 6 L38 6 L38 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export function CreativeIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wand / sparkle */}
      <path d="M8 40 L28 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
      <rect x="25" y="17" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" opacity="0.7"/>
      {/* Sparkles */}
      <path d="M12 10 L13.5 14 L12 18 L10.5 14 Z" fill="currentColor" opacity="0.9"/>
      <path d="M36 6 L37 9 L36 12 L35 9 Z" fill="currentColor" opacity="0.6"/>
      <path d="M42 20 L43.5 23 L42 26 L40.5 23 Z" fill="currentColor" opacity="0.5"/>
      <circle cx="12" cy="10" r="1" fill="currentColor"/>
      <circle cx="36" cy="6" r="0.8" fill="currentColor" opacity="0.7"/>
      {/* Small stars */}
      <path d="M6 22 L6.8 24 L8 24.8 L6.8 25.6 L6 27.6 L5.2 25.6 L4 24.8 L5.2 24 Z" fill="currentColor" opacity="0.4"/>
    </svg>
  )
}

export function SalesIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chat bubbles */}
      <rect x="4" y="8" width="28" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.08"/>
      <path d="M8 26 L6 32 L14 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      {/* Lines inside bubble */}
      <path d="M10 16 L22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      <path d="M10 20 L18 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
      {/* Lightning bolt — speed indicator */}
      <path d="M30 18 L38 4 L38 22 L44 22 L36 42 L36 24 L30 24 Z" fill="currentColor" opacity="0.9"/>
    </svg>
  )
}

export function OperationsIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <circle cx="24" cy="24" r="4" fill="currentColor"/>
      <path d="M24 4 L24 10M24 38 L24 44M4 24 L10 24M38 24 L44 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      <path d="M10.1 10.1 L14.2 14.2M33.8 33.8 L37.9 37.9M37.9 10.1 L33.8 14.2M14.2 33.8 L10.1 37.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    </svg>
  )
}
