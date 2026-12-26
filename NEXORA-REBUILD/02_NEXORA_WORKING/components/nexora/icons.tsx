// Icônes dessinées, trait unique 1.5, coins arrondis.
type P = { className?: string }

export function ArrowIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  )
}

export function PlusIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden className={className}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  )
}

export function UpIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  )
}

export function StarIcon({ className }: P) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden className={className}>
      <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" fill="currentColor" />
    </svg>
  )
}

export function PlayIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className={className}>
      <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" fill="currentColor" />
    </svg>
  )
}

export function CloseIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden className={className}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  )
}

// Bulle de discussion avec combiné : WhatsApp, dessiné au même trait que les autres icônes.
export function ChatIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M2.4 13.6l.8-2.6A5.9 5.9 0 1 1 5.2 13z" />
      <path d="M6 5.6c0 2.3 2.1 4.4 4.4 4.4l.8-1.1-1.4-.7-.6.6a3 3 0 0 1-2-2l.6-.6-.7-1.4z" />
    </svg>
  )
}

export function MailIcon({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
      <path d="M2.5 4.5L8 8.5l5.5-4" />
    </svg>
  )
}
